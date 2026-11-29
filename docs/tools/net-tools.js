/* Client-side only. No network calls. IPv4 and IPv6 subnet math for the free PathProbe tools.
   Works in the browser (window.NetTools) and in Node tests (module.exports). */
(function (root) {
  "use strict";

  /* ---------- IPv4 ---------- */
  function parseIpv4(s) {
    var m = String(s || "").trim().match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
    if (!m) throw new Error("Enter an IPv4 address like 192.0.2.10.");
    var n = 0;
    for (var i = 1; i <= 4; i++) {
      var o = Number(m[i]);
      if (o > 255) throw new Error("Each IPv4 octet must be 0-255.");
      n = n * 256 + o;
    }
    return n;
  }

  function ipv4ToString(n) {
    return [Math.floor(n / 16777216) % 256, Math.floor(n / 65536) % 256, Math.floor(n / 256) % 256, n % 256].join(".");
  }

  function maskFromPrefix(p) {
    return p === 0 ? 0 : (Math.pow(2, 32) - Math.pow(2, 32 - p));
  }

  function prefixFromMask(mask) {
    var p = 0;
    var seenZero = false;
    for (var bit = 31; bit >= 0; bit--) {
      var set = Math.floor(mask / Math.pow(2, bit)) % 2 === 1;
      if (set) {
        if (seenZero) throw new Error("That mask is not contiguous, so it is not a valid subnet mask.");
        p++;
      } else seenZero = true;
    }
    return p;
  }

  function toBinary32(n) {
    var b = n.toString(2);
    while (b.length < 32) b = "0" + b;
    return b.slice(0, 8) + "." + b.slice(8, 16) + "." + b.slice(16, 24) + "." + b.slice(24);
  }

  function ipv4Type(n, p) {
    if (p === 0) return "Entire IPv4 address space (default route)";
    function inNet(net, p) { var size = Math.pow(2, 32 - p); return n >= parseIpv4(net) && n < parseIpv4(net) + size; }
    if (inNet("192.0.2.0", 24) || inNet("198.51.100.0", 24) || inNet("203.0.113.0", 24)) return "Documentation (RFC 5737)";
    if (inNet("10.0.0.0", 8) || inNet("172.16.0.0", 12) || inNet("192.168.0.0", 16)) return "Private (RFC 1918)";
    if (inNet("100.64.0.0", 10)) return "Shared address space / CGNAT (RFC 6598)";
    if (inNet("127.0.0.0", 8)) return "Loopback";
    if (inNet("169.254.0.0", 16)) return "Link-local / APIPA (RFC 3927)";
    if (inNet("198.18.0.0", 15)) return "Benchmarking (RFC 2544)";
    if (inNet("224.0.0.0", 4)) return "Multicast";
    if (inNet("240.0.0.0", 4)) return n === 4294967295 ? "Limited broadcast" : "Reserved (Class E)";
    if (inNet("0.0.0.0", 8)) return "\"This network\" (0.0.0.0/8)";
    return "Public (globally routable)";
  }

  /* Accepts "10.0.0.0/22", "10.0.0.5 255.255.252.0", or separate address + prefix/mask. */
  function calcIpv4(addr, prefixOrMask) {
    var a = String(addr || "").trim();
    var pm = prefixOrMask == null ? "" : String(prefixOrMask).trim();
    var m = a.match(/^([0-9.]+)\s*(?:\/\s*(\d{1,2})|\s+([0-9.]+))?$/);
    if (!m) throw new Error("Enter an IPv4 address with a prefix, like 192.0.2.0/24.");
    var ip = parseIpv4(m[1]);
    var p;
    if (m[2] != null) p = Number(m[2]);
    else if (m[3] != null) p = prefixFromMask(parseIpv4(m[3]));
    else if (pm !== "") {
      if (pm.charAt(0) === "/") pm = pm.slice(1);
      p = pm.indexOf(".") >= 0 ? prefixFromMask(parseIpv4(pm)) : Number(pm);
    } else throw new Error("Add a prefix length (for example /24) or a dotted mask.");
    if (!Number.isInteger(p) || p < 0 || p > 32) throw new Error("IPv4 prefix length must be 0-32.");
    var mask = maskFromPrefix(p);
    var size = Math.pow(2, 32 - p);
    var network = ip - (ip % size);
    var broadcast = network + size - 1;
    var first, last, usable;
    if (p === 32) { first = last = network; usable = 1; }
    else if (p === 31) { first = network; last = broadcast; usable = 2; }
    else { first = network + 1; last = broadcast - 1; usable = size - 2; }
    return {
      family: 4,
      input: ipv4ToString(ip),
      prefixLength: p,
      cidr: ipv4ToString(network) + "/" + p,
      network: ipv4ToString(network),
      broadcast: p >= 31 ? null : ipv4ToString(broadcast),
      mask: ipv4ToString(mask),
      wildcard: ipv4ToString(4294967295 - mask),
      maskBinary: toBinary32(mask),
      firstHost: ipv4ToString(first),
      lastHost: ipv4ToString(last),
      totalAddresses: size,
      usableHosts: usable,
      type: ipv4Type(network, p),
      note: p === 31 ? "A /31 is a point-to-point link (RFC 3021): both addresses are usable and there is no broadcast." :
            p === 32 ? "A /32 is a single host route." : ""
    };
  }

  /* Split an IPv4 network into subnets of a longer prefix. Returns at most `limit` rows. */
  function splitIpv4(cidr, newPrefix, limit) {
    var base = calcIpv4(cidr);
    var np = Number(newPrefix);
    if (!Number.isInteger(np) || np < base.prefixLength || np > 32) throw new Error("The new prefix must be between /" + base.prefixLength + " and /32.");
    var count = Math.pow(2, np - base.prefixLength);
    var size = Math.pow(2, 32 - np);
    var start = parseIpv4(base.network);
    var rows = [];
    var max = Math.min(count, limit || 256);
    for (var i = 0; i < max; i++) {
      var r = calcIpv4(ipv4ToString(start + i * size) + "/" + np);
      rows.push(r);
    }
    return { count: count, shown: rows.length, subnets: rows };
  }

  /* ---------- IPv6 (BigInt) ---------- */
  var B = typeof BigInt === "function" ? BigInt : null;

  function parseIpv6(s) {
    if (!B) throw new Error("This browser is too old for IPv6 math (no BigInt).");
    var str = String(s || "").trim().toLowerCase();
    if (str.indexOf("%") >= 0) throw new Error("Remove the zone index (the %... part) first.");
    if (!/^[0-9a-f:.]+$/.test(str) || str.indexOf(":") < 0) throw new Error("Enter an IPv6 address like 2001:db8::1.");
    var tail = [];
    var lastColon = str.lastIndexOf(":");
    var lastPart = str.slice(lastColon + 1);
    if (lastPart.indexOf(".") >= 0) {
      var v4 = parseIpv4(lastPart);
      tail = [Math.floor(v4 / 65536), v4 % 65536];
      str = str.slice(0, lastColon + 1) + "0:0";
    }
    var dbl = str.split("::");
    if (dbl.length > 2) throw new Error("An IPv6 address can contain \"::\" only once.");
    function groups(part) {
      if (part === "") return [];
      return part.split(":").map(function (g) {
        if (!/^[0-9a-f]{1,4}$/.test(g)) throw new Error("Each IPv6 group must be 1-4 hex digits.");
        return parseInt(g, 16);
      });
    }
    var head = groups(dbl[0]);
    var all;
    if (dbl.length === 2) {
      var back = groups(dbl[1]);
      var fill = 8 - head.length - back.length;
      if (fill < 1) throw new Error("Too many groups for an address that uses \"::\".");
      all = head.concat(new Array(fill).fill(0), back);
    } else {
      all = head;
      if (all.length !== 8) throw new Error("A full IPv6 address has 8 groups.");
    }
    if (tail.length) { all[6] = tail[0]; all[7] = tail[1]; }
    var n = B(0);
    for (var i = 0; i < 8; i++) n = (n << B(16)) + B(all[i]);
    return n;
  }

  function ipv6Groups(n) {
    var g = [];
    for (var i = 7; i >= 0; i--) g.push(Number((n >> B(16 * i)) & B(0xffff)));
    return g;
  }

  function ipv6Expanded(n) {
    return ipv6Groups(n).map(function (x) { var h = x.toString(16); while (h.length < 4) h = "0" + h; return h; }).join(":");
  }

  /* RFC 5952 canonical text form. */
  function ipv6Compressed(n) {
    var g = ipv6Groups(n);
    var bestStart = -1, bestLen = 0;
    for (var i = 0; i < 8;) {
      if (g[i] === 0) {
        var j = i;
        while (j < 8 && g[j] === 0) j++;
        if (j - i > bestLen) { bestStart = i; bestLen = j - i; }
        i = j;
      } else i++;
    }
    var hex = g.map(function (x) { return x.toString(16); });
    if (bestLen < 2) return hex.join(":");
    var left = hex.slice(0, bestStart).join(":");
    var right = hex.slice(bestStart + bestLen).join(":");
    return left + "::" + right;
  }

  function ipv6Type(n, p) {
    if (p === 0) return "Entire IPv6 address space (default route)";
    function inNet(net, p) {
      var base = parseIpv6(net);
      var shift = B(128 - p);
      return (n >> shift) === (base >> shift);
    }
    if (n === B(0)) return "Unspecified (::)";
    if (n === B(1)) return "Loopback (::1)";
    if (inNet("2001:db8::", 32)) return "Documentation (RFC 3849)";
    if (inNet("3fff::", 20)) return "Documentation (RFC 9637)";
    if (inNet("fe80::", 10)) return "Link-local";
    if (inNet("fc00::", 7)) return "Unique local address / ULA (RFC 4193)";
    if (inNet("ff00::", 8)) return "Multicast";
    if (inNet("::ffff:0:0", 96)) return "IPv4-mapped";
    if (inNet("64:ff9b::", 96)) return "NAT64 well-known prefix";
    if (inNet("2002::", 16)) return "6to4";
    if (inNet("2001::", 32)) return "Teredo";
    if (inNet("2000::", 3)) return "Global unicast";
    return "Reserved / other";
  }

  function pow2(e) { return B(1) << B(e); }

  function bigWithCommas(x) {
    return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  }

  function calcIpv6(addr, prefix) {
    var a = String(addr || "").trim();
    var p;
    var slash = a.indexOf("/");
    if (slash >= 0) { p = Number(a.slice(slash + 1).trim()); a = a.slice(0, slash); }
    else if (prefix != null && String(prefix).trim() !== "") p = Number(String(prefix).trim().replace(/^\//, ""));
    else throw new Error("Add a prefix length, like 2001:db8::/48.");
    if (!Number.isInteger(p) || p < 0 || p > 128) throw new Error("IPv6 prefix length must be 0-128.");
    var ip = parseIpv6(a);
    var hostBits = 128 - p;
    var size = pow2(hostBits);
    var network = (ip >> B(hostBits)) << B(hostBits);
    var last = network + size - B(1);
    var res = {
      family: 6,
      input: ipv6Compressed(ip),
      expanded: ipv6Expanded(ip),
      prefixLength: p,
      cidr: ipv6Compressed(network) + "/" + p,
      network: ipv6Compressed(network),
      networkExpanded: ipv6Expanded(network),
      firstAddress: ipv6Compressed(network),
      lastAddress: ipv6Compressed(last),
      totalAddresses: size,
      totalAddressesText: hostBits <= 64 ? bigWithCommas(size) : "2^" + hostBits,
      totalAddressesPow: "2^" + hostBits,
      subnets64: p <= 64 ? (p === 64 ? "1" : (64 - p <= 40 ? bigWithCommas(pow2(64 - p)) : "2^" + (64 - p))) : "n/a (longer than /64)",
      type: ipv6Type(network, p),
      note: p === 64 ? "A /64 is the standard size for one LAN segment; SLAAC needs a /64." :
            p === 127 ? "A /127 is the recommended size for point-to-point links (RFC 6164)." :
            p === 128 ? "A /128 is a single host." : ""
    };
    return res;
  }

  /* Auto-detect the family. */
  function calc(addr, prefix) {
    return String(addr || "").indexOf(":") >= 0 ? calcIpv6(addr, prefix) : calcIpv4(addr, prefix);
  }

  root.NetTools = {
    parseIpv4: parseIpv4,
    ipv4ToString: ipv4ToString,
    calcIpv4: calcIpv4,
    splitIpv4: splitIpv4,
    parseIpv6: parseIpv6,
    ipv6Compressed: ipv6Compressed,
    ipv6Expanded: ipv6Expanded,
    calcIpv6: calcIpv6,
    calc: calc
  };
  if (typeof module !== "undefined" && module.exports) module.exports = root.NetTools;
})(typeof globalThis !== "undefined" ? globalThis : this);
