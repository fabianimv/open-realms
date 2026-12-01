/* eslint-disable */
// @ts-nocheck
// ============================================================================
// ARCHIVO GENERADO — no editar a mano.
// Motor Rust de Reinos Abiertos (rust/plomero-engine) compilado a JavaScript con
// wasm32 + wasm2js para correr en Expo Go (Hermes). Regenerar: npm run engine:build
// ============================================================================

  var bufferView;
  var base64ReverseLookup = new Uint8Array(123/*'z'+1*/);
  for (var i = 25; i >= 0; --i) {
    base64ReverseLookup[48+i] = 52+i; // '0-9'
    base64ReverseLookup[65+i] = i; // 'A-Z'
    base64ReverseLookup[97+i] = 26+i; // 'a-z'
  }
  base64ReverseLookup[43] = 62; // '+'
  base64ReverseLookup[47] = 63; // '/'
  /** @noinline Inlining this function would mean expanding the base64 string 4x times in the source code, which Closure seems to be happy to do. */
  function base64DecodeToExistingUint8Array(uint8Array, offset, b64) {
    var b1, b2, i = 0, j = offset, bLength = b64.length, end = offset + (bLength*3>>2) - (b64[bLength-2] == '=') - (b64[bLength-1] == '=');
    for (; i < bLength; i += 4) {
      b1 = base64ReverseLookup[b64.charCodeAt(i+1)];
      b2 = base64ReverseLookup[b64.charCodeAt(i+2)];
      uint8Array[j++] = base64ReverseLookup[b64.charCodeAt(i)] << 2 | b1 >> 4;
      if (j < end) uint8Array[j++] = b1 << 4 | b2 >> 2;
      if (j < end) uint8Array[j++] = b2 << 6 | base64ReverseLookup[b64.charCodeAt(i+3)];
    }
  }
function initActiveSegments(imports) {
  base64DecodeToExistingUint8Array(bufferView, 1048576, "ASvAAiB4wAAJUkVMSVFVSUEgwAEvwAABK8AAFnNsaWNlIGluZGV4IHN0YXJ0cyBhdCDADSBidXQgZW5kcyBhdCDAACBpbmRleCBvdXQgb2YgYm91bmRzOiB0aGUgbGVuIGlzIMASIGJ1dCB0aGUgaW5kZXggaXMgwAAXwqFPQkpFVElWT1MgQ09NUExFVE9TISDADiBkZXNwZXJ0w7MgZW4gwAAJT2JqZXRpdm8gwAEvwAwg4oCiIGZhbHRhbiDAABJyYW5nZSBzdGFydCBpbmRleCDAIiBvdXQgb2YgcmFuZ2UgZm9yIHNsaWNlIG9mIGxlbmd0aCDAABByYW5nZSBlbmQgaW5kZXggwCIgb3V0IG9mIHJhbmdlIGZvciBzbGljZSBvZiBsZW5ndGggwAARbWluID4gbWF4LiBtaW4gPSDACCwgbWF4ID0gwAAkbWluID4gbWF4LCBvciBlaXRoZXIgd2FzIE5hTi4gbWluID0gwAgsIG1heCA9IMAAEGFzc2VydGlvbiBgbGVmdCDAFyByaWdodGAgZmFpbGVkCiAgbGVmdDogwAkKIHJpZ2h0OiDAABBhc3NlcnRpb24gYGxlZnQgwBAgcmlnaHRgIGZhaWxlZDogwAkKICBsZWZ0OiDACQogcmlnaHQ6IMAAD1ZpYWplIHLDoXBpZG86IMAAwAI6IMAAASvABCDil48AB0ZBTFRBTiDABCDil48AL3J1c3QvZGVwcy9oYXNoYnJvd24tMC4xNy4xL3NyYy9yYXcucnMAL3J1c3RjLzJkODE0NGI3ODgwNTk3YjZlNmQzZGZkNjNhOWE5ZWZhZTNmNTMzZDMvbGlicmFyeS9jb3JlL3NyYy9udW0vaW1wL2ZsdDJkZWMvc3RyYXRlZ3kvZ3Jpc3UucnMAL3J1c3RjLzJkODE0NGI3ODgwNTk3YjZlNmQzZGZkNjNhOWE5ZWZhZTNmNTMzZDMvbGlicmFyeS9hbGxvYy9zcmMvZm10LnJzAHNyYy9nZW4vbWFnbmV0LnJzAHNyYy9zaW0vaW50ZXJhY3QucnMAL3J1c3RjLzJkODE0NGI3ODgwNTk3YjZlNmQzZGZkNjNhOWE5ZWZhZTNmNTMzZDMvbGlicmFyeS9jb3JlL3NyYy9udW0vaW1wL2RpeV9mbG9hdC5ycwBzcmMvZ2VuL3Jvb3RzLnJzAHNyYy9zaW0vYWN0b3JzLnJzAHNyYy9zaW0vdG9vbHMucnMAL3J1c3RjLzJkODE0NGI3ODgwNTk3YjZlNmQzZGZkNjNhOWE5ZWZhZTNmNTMzZDMvbGlicmFyeS9zdGQvc3JjL3N5cy9zeW5jL211dGV4L25vX3RocmVhZHMucnMAL3J1c3RjLzJkODE0NGI3ODgwNTk3YjZlNmQzZGZkNjNhOWE5ZWZhZTNmNTMzZDMvbGlicmFyeS9zdGQvc3JjL3N5cy90aHJlYWRfbG9jYWwvbm9fdGhyZWFkcy5ycwAvcnVzdGMvMmQ4MTQ0Yjc4ODA1OTdiNmU2ZDNkZmQ2M2E5YTllZmFlM2Y1MzNkMy9saWJyYXJ5L3N0ZC9zcmMvc3lzL3N5bmMvcndsb2NrL25vX3RocmVhZHMucnMAc3JjL2pzb24ucnMAL3J1c3RjLzJkODE0NGI3ODgwNTk3YjZlNmQzZGZkNjNhOWE5ZWZhZTNmNTMzZDMvbGlicmFyeS9jb3JlL3NyYy9udW0vaW1wL2ZsdDJkZWMvc3RyYXRlZ3kvZHJhZ29uLnJzAC9ydXN0Yy8yZDgxNDRiNzg4MDU5N2I2ZTZkM2RmZDYzYTlhOWVmYWUzZjUzM2QzL2xpYnJhcnkvY29yZS9zcmMvbnVtL2ltcC9iaWdudW0ucnMAc3JjL2dlbi9pbmsucnMAL3J1c3RjLzJkODE0NGI3ODgwNTk3YjZlNmQzZGZkNjNhOWE5ZWZhZTNmNTMzZDMvbGlicmFyeS9zdGQvc3JjL3N5bmMvb25jZS5ycwBzcmMvZ2VuL21vZC5ycwBzcmMvc2ltL21vZC5ycwAvcnVzdGMvMmQ4MTQ0Yjc4ODA1OTdiNmU2ZDNkZmQ2M2E5YTllZmFlM2Y1MzNkMy9saWJyYXJ5L2FsbG9jL3NyYy9yYXdfdmVjL21vZC5ycwAvcnVzdGMvMmQ4MTQ0Yjc4ODA1OTdiNmU2ZDNkZmQ2M2E5YTllZmFlM2Y1MzNkMy9saWJyYXJ5L2NvcmUvc3JjL251bS9pbXAvZmx0MmRlYy9tb2QucnMAL3J1c3QvZGVwcy9kbG1hbGxvYy0wLjIuMTMvc3JjL2RsbWFsbG9jLnJzAC9ydXN0Yy8yZDgxNDRiNzg4MDU5N2I2ZTZkM2RmZDYzYTlhOWVmYWUzZjUzM2QzL2xpYnJhcnkvY29yZS9zcmMvbnVtL2YzMi5ycwAoRGVzcGllcnRhcyBlbiBlbCBzYW50dWFyaW8g4oCiIHBlcmRpc3RlIMAGIG9yYmVzAALCocAIISBDcnV6YSDADCBhbmlsbG9zIGVuIMACIHMAClNhbnR1YXJpbyDAJiBhY3RpdmFkbyDigKIgYWJyZSBlbCBNQVBBIHBhcmEgdmlhamFyAAErwAkgU0VNSUxMQVMAGMKhREVTQUbDjU8gU1VQRVJBRE8gY29uIMAaIHMgZGUgc29icmEhICsxIFJlbGlxdWlhICjAAS/AASkAGMKhU0VDUkVUTyBERVNDVUJJRVJUTyEgKMABL8ABKQCRBRAATAAAAOIAAAAUAAAAT25jZSBpbnN0YW5jZSBoYXMgcHJldmlvdXNseSBiZWVuIHBvaXNvbmVkb25lLXRpbWUgaW5pdGlhbGl6YXRpb24gbWF5IG5vdCBiZSBwZXJmb3JtZWQgcmVjdXJzaXZlbHlBdHRlbXB0ZWQgdG8gaW5pdGlhbGl6ZSB0aHJlYWQtbG9jYWwgd2hpbGUgaXQgaXMgYmVpbmcgZHJvcHBlZAIEEABeAAAAawAAAA0AAAAAAAAA///////////QCBA=");
  base64DecodeToExistingUint8Array(bufferView, 1050856, "kQUQAEwAAADiAAAAMQAAAHEDEAAQAAAA1QEAAB8AAAB7ImVycm9yIjoiaW52YWxpZF9oYW5kbGUifWhlYXZ5cG93ZXJfZG93bmRpZWJvc3NzcHJpbmdtZWRpdW1zdGFnZV9jbGVhcnN1Y2Nlc3MAAO0FEAAOAAAAcAMAACIAAADtBRAADgAAAHkDAAAsAAAAY2hlY2twb2ludAAA7QUQAA4AAAAoAQAAGQAAAEFNQU5FQ0U6IGxvcyBnaXJhc29sZXMgdnVlbHZlbiBhIGltcHVsc2FydGVDQUUgTEEgTk9DSEU6IGJyaWxsYW4gbGFzIGVzY2FsZXJhcyBkZSBsdWNpw6lybmFnYXMgeSBzYWxlbiBsYXMgc29tYnJhc2NoYXNlX2dyb3dscG9ydGFsY2FwZV9zcGlubGlnaHR3cmVuY2hfdGhyb3cAAADtBRAADgAAAK0DAAAlAAAAc3BsYXNowqFTSU4gQUlSRSEgQnVzY2EgY29sdW1uYXMgZGUgYnVyYnVqYXMgbyBzYWwgYSBsYSBzdXBlcmZpY2llc3dpbXdhbGxfanVtcGp1bXBzcGluX2p1bXBidW1wYm91bmNlbGFuZAAA7QUQAA4AAADDAAAAHgAAAO0FEAAOAAAAUQAAABMAAADtBRAADgAAAFwAAAATAAAA7QUQAA4AAABkAAAAFgAAAO0FEAAOAAAAbwAAABYAAAC/BBAACwAAACwAAAANAAAAZmFsc2V0cnVlcm9vdHNpbmttYWduZXQA0AYQAEsAAAAdBgAACQAAAGdyb3dTaW4gc2VtaWxsYXMg4oCiIHJlY29nZSBicm90ZXMgdmVyZGVzIG8gY29tcHJhIHVuYSBCb2xzYSBkZSBTZW1pbGxhc2dvYWxfbG9ja2VkQVpVTE5BUkFOSkFWRVJERXN3aXRjaF90b2dnbGV0aWNrU8OzbG8gdGllbmVzIHRpbnRhIEFaVUwg4oCiIGJ1c2NhIGxhcyBtZWpvcmFzIG5hcmFuamEgeSB2ZXJkZXBhaW50AACUAxAAEAAAAOcBAAA1AAAAZ3Jhdml0eV9mbGlwlAMQABAAAABXAQAAHQAAAJQDEAAQAAAAXwEAAB0AAABjcnVtYmxlbWFnbmV0X2xhdW5jaHNsYW2UAxAAEAAAALkBAAAdAAAAlAMQABAAAADAAQAAHQAAAMKhTkVDRVNJVEEgRElBTUFOVEUhlAMQABAAAACXAAAAIwAAAGRyaWxsAAAAlAMQABAAAACbAAAAHQAAACszIOKXjysxIOKXj2dlbWJyZWFrX2Jsb2NrAACUAxAAEAAAAHcAAAAjAAAAggMQABEAAABEAAAAIgAAAGtpY2tzdG9tcGNvbWJvAACCAxAAEQAAAG8AAAAdAAAAggMQABEAAAA6AQAAIgAAAIIDEAARAAAADAAAABUAAABib3NzX3Nob3TCoUlOVklFUlRFIFRVIFBPTE8gKFkpIcKhVVNBIEVMIENPTE9SIERFTCBBVVJBIWJvc3NfaGl0wqFFbCBndWFyZGnDoW4gc2UgZW5mdXJlY2UhIChGQVNFIDIpYm9zc19yb2FywqFHVUFSREnDgU4gREVSUk9UQURPISBFbnRyYSBhbCBwb3J0YWwgZGVsIHNhbnR1YXJpb2Jvc3NfZGVmZWF0T1RSTyBDT0xPUmZyYWdtZW50AACCAxAAEQAAAMECAAAhAAAAggMQABEAAADEAgAAJwAAAHNwbGF0dGFsawAAAAcDEAATAAAAIAAAABUAAAAHAxAAEwAAACEBAAAbAAAABwMQABMAAAAsAQAAHgAAAMKhQ09SQVrDk04gRVhUUkEhwqFDT1JBWsOTTiBFWFRSQSEgVHUgdmlkYSBtw6F4aW1hIGF1bWVudMOzY2hlc3QHAxAAEwAAAGUBAAAbAAAABwMQABMAAABoAQAAHgAAAGFyZW5hX3dhdmVjbG9ja8KhU2UgYWNhYsOzIGVsIHRpZW1wbyEgVnVlbHZlIGFsIHTDs3RlbSBwYXJhIHJlaW50ZW50YXJlcnJvcgAHAxAAEwAAAJcBAAAkAAAABwMQABMAAACbAQAALwAAAHRyZWFzdXJlcmluZwcDEAATAAAARQEAACIAAABzZWNyZXTCoVBPUlRBTCBBQklFUlRPIXZhdWx0X29wZW5BTFRBUndhcm5pbmcAAAAHAxAAEwAAAOQAAAAeAAAABwMQABMAAAByAAAAHAAAAAcDEAATAAAAjQAAADsAAABjb2luKzUg4pePK+KZpWhlYXJ0KzIgU0VNSUxMQVNwb3dlcnVwX2NvbGxlY3RvbmVfdXDCoUJPVEFTIERFIERPQkxFIFNBTFRPISBQdWxzYSBBIG90cmEgdmV6IGVuIGVsIGFpcmXCoVRBTEFEUk8gREUgRElBTUFOVEUhIFlhIHBlcmZvcmFzIHBpZWRyYSB5IGxhZHJpbGxvwqFUSU5UQSBOQVJBTkpBISBZIGNhbWJpYSBkZSBjb2xvciDigKIgY29ycmVzIGFsIGRvYmxlIHNvYnJlIGVsbGHCoVRJTlRBIFZFUkRFISBUZSBwZWdhcyBhIHBhcmVkZXMgeSB0ZWNob3MgcGludGFkb3PCoVRBTlFVRSBERSBPWMONR0VOTyEgQnVjZWFzIGVsIGRvYmxlIGRlIHRpZW1wb8KhQk9UQVMgSU3DgU4hIE3DoXMgYWxjYW5jZSB5IG3DoXMgaW1wdWxzbyBtYWduw6l0aWNvcG93ZXJ1cAAAAAcDEAATAAAAdQAAACQAAADCoU1BUEEgREVMIFRFU09STyEgQ29mcmVzIHkgcmVsaXF1aWFzIGFwYXJlY2VuIGVuIGVsIG1hcGHCoUlNw4FOIERFIE9SQkVTISBBdHJhZXMgb3JiZXMgZGVzZGUgbGVqb3PCoURBU0ggVFVSQk8hIFJlY2FyZ2EgY2FzaSBpbnN0YW50w6FuZWHCoUJPTFNBIERFIFNFTUlMTEFTISBMbGV2YXMgaGFzdGEgMTUgc2VtaWxsYXPCoVRJTlRBIFLDgVBJREEhIERpc3BhcmFzIG3DoXMgc2VndWlkb8KhUFVMU08gQU1QTElGSUNBRE8hIE3DoXMgcmFkaW8geSByZWNhcmdhwqFHUkFDSUFTIWJ1ecKhQUdPVEFETyFtb2xlc2hhZGVndWxsZXJhc2VyamVsbHljcmFiZHJvbmViYXRiZWV0bGVwdWZmZXJpbmtsaW5na2luZ19tb2xlY2hyb21hX2tyYWtlbm1hZ25ldF9sZXZpYXRoYW5vcmJiaWdfb3Jic2VlZHJlbGljaGVhcnRfY29udGFpbmVydXBfZG91YmxlX2p1bXB1cF9kaWFtb25kX2RyaWxsdXBfcGFpbnRfb3JhbmdldXBfcGFpbnRfZ3JlZW51cF9veHlnZW51cF9tYWduZXRfYm9vdHNlbGRlcmtpZG1lcmNoYW50c2FpbG9ycm9ib3RzYWdlQ09SQVrDk04gRVhUUkFNQVBBIERFTCBURVNPUk9JTcOBTiBERSBPUkJFU0RBU0ggVFVSQk9CT0xTQSBERSBTRU1JTExBU1RJTlRBIFLDgVBJREFQVUxTTyBBTVBMSUZJQ0FET3RyZWFzdXJlX21hcG9yYl9tYWduZXRkYXNoX3R1cmJvc2VlZF9wb3VjaHJhcGlkX2lua3B1bHNlX2FtcGhvdXNlX2Fob3VzZV9ibGFtcHNpZ25mZW5jZWNyYXRlYmFycmVsYnVzaGJpZ190cmVlY3JhbmVjaGltbmV5bGlnaHRob3VzZW1hc3RzdGF0dWVyb2NrZmxvd2Vyc3RlbnRwaWxsYXJhbmNob3JhbnRlbm5hY2Fubm90IHJlY3Vyc2l2ZWx5IGFjcXVpcmUgbXV0ZXgAAKUDEABcAAAAEwAAAAkAAABwdWxzZXNob2Nrd2F2ZWJvc3Nfb3Jibm9uZXdhbGxfbGVmdHdhbGxfcmlnaHRjZWlsaW5n3gUQAA4AAABrAgAAHwAAAN4FEAAOAAAAwwAAABUAAADeBRAADgAAAM4AAAAVAAAA3gUQAA4AAABwAgAAIAAAAGZyYW1laXNOaWdodGNhbWVyYVhjYW1lcmFZc2hha2VvcmJzc2NvcmVyZWxpY3NzZWNyZXRzRm91bmRjaGVzdHNPcGVuZWRwb3J0YWxPcGVucmVzcGF3blNocmluZWNsZWFyZWRjbGVhclRpbWVycmVxdWVzdE5leHRyZXR1cm5Ib2xkaGludFRpbWVyaGludG11c2ljcGxheWVyeHl2eHZ5ZmFjaW5nb25Hcm91bmRocG1heEhwaW52dWxuY2xpbWJpbmdzd2ltbWluZ2dsaWRpbmdzdHVja294eWdlbm1heE94eWdlbnBvbGFyaXR5cGFpbnRDb2xvcnNlZWRzbWF4U2VlZHNkcmlsbGluZ3Nob290aW5nZGFzaFRpbWVyZGFzaENvb2xkb3duc2xhbW1pbmdhbmltbGFuZFRpbWVyZGVhdGhUaW1lcnVwZ3JhZGVzZG91YmxlSnVtcGRpYW1vbmREcmlsbHBhaW50T3JhbmdlcGFpbnRHcmVlbm94eWdlblRhbmttYWduZXRCb290c3RyZWFzdXJlTWFwb3JiTWFnbmV0ZGFzaFR1cmJvcmFwaWRJbmtwdWxzZUFtcGd1YXJkaWFua2luZG5hbWV3aGFjdGl2ZWRlZmVhdGVkcGhhc2VzdGF0ZWh1cnRUaW1lcm5lZWRlZENvbG9ybnVsbCxlbmVtaWVzcGtmcmFnYmVhY3NocmNoc3NlY3RyZG5wY0xpbmVzc29sZHRyaWFsvwQQAAsAAAA7AgAAIQAAAHByb2pmeGZ0ZHRkcGRlZXZlbnRzeyJ0eXBlIjoic2Z4IiwiaWQiOnsidHlwZSI6ImhhcHRpYyIsImtpbmQiOnsidHlwZSI6InJlYWxtX2NsZWFyZWQiLHJlYWxtSW5kZXhleHBsb3JlZFBjdHRpbWVGcmFtZXNzZWNyZXRzY2hlc3RzAL8EEAALAAAAEgIAAB8AAAByZWFsbWxldmVsSW5kZXhjb2xzcm93c2RheUxlbmd0aGhhc0RheU5pZ2h0d2F0ZXJSb3dwb3J0YWxYcG9ydGFsWWZyYWdtZW50c05lZWRlZHJlbGljc1RvdGFsZ3VhcmRpYW5OYW1ldGlsZXNzdXJmYWNlc2hyaW5lc2ZyYWdtZW50c2JlYWNvbnN6b25lc3N1bmZsb3dlcnNwaWNrdXBzbnBjc3RyaWFsc2RlY29ydGltZXJpbmdzbGluZXNzaG9wbGFiZWxwcmljZWJ1YmJsZXN1cGRyYWZ0aWRjb2xvcu0FEAAOAAAAKwAAAD4AAADtBRAADgAAAC8AAAAjAAAAcm9vdHNfZGF5cm9vdHNfbmlnaHRjYXZlc3NreWFieXNzUHVlcnRvIFRpbnRhIOKAoiBYIGRpc3BhcmEgdGludGEsIFkgY2FtYmlhIGNvbG9yLCBtYW50w6luIEEgcGFyYSBwbGFuZWFyUFVFUlRPIFRJTlRBSVNMQSBDRU5UUkFMQVRBTEFZQSBBTFRBQkFSQ08gTkFVRlJBR0FET0FSUkVDSUZFIEVTVEVGQVJPIEVTVEVLUkFLRU4gQ1JPTcOBVElDT8KhQWhveSEgRXN0YXMgaXNsYXMgZmxvdGFuIHNvYnJlIHRpbnRhIHZpdmEuRW5jaWVuZGUgbG9zIDYgZmFyb3MgY29uIHN1IGNvbG9yIGRlIHRpbnRhLkF6dWwgcmVib3RhLCBuYXJhbmphIGFjZWxlcmEsIHZlcmRlIHNlIHBlZ2EuTWFudMOpbiBBIGVuIGVsIGFpcmUgcGFyYSBwbGFuZWFyLkVuIGVsIGJhcmNvIGh1bmRpZG8gaGF5IHVuYSBlc2NvdGlsbGEgcm90YS4uLgAAbBkQACwAAACYGRAAKwAAAMMZEAAsAAAA7xkQACIAAAARGhAALQAAAENBUElUQU5BIE1BUkVBwqFScnJrISDilrIgcGFyYSBjb21wcmFyLiDCoVJycmshAHYaEAAhAAAAAQAAABkAAAAFAAAAIwAAAAIAAAAoAAAAAAAAADcAAAADAAAARgAAAExPUk8gTUVSQ0FERVJQaW50YSBlbCBzdWVsbyBkZSBhenVsIHkgc2FsdGE6IMKhYm9pbmchTG9zIEJvcnJhZG9yZXMgbGltcGlhbiB0dSBwaW50dXJhLiDCoU9qbyFQbGFuZWEgZGVudHJvIGRlbCB2aWVudG8geSBzdWJpcsOhcyBhbCBjaWVsby4A1RoQACgAAAD9GhAAKQAAACYbEAAtAAAATknDkUEgVElaQURlc2RlIGFxdcOtIHZlbyB1bmEgcmVsaXF1aWEganVudG8gYWwgbWFyLi4uRWwgS3Jha2VuIHPDs2xvIHN1ZnJlIGNvbiBlbCBjb2xvciBxdWUgbXVlc3RyYS5VbmEgcGFyZWQgZGUgZXN0ZSBmYXJvIHN1ZW5hIGh1ZWNhLnYbEAAsAAAAohsQAC8AAADRGxAAIwAAAFZJR8ONQQAAhgAAADYAAACNAAAALgAAAI0AAAAkAAAAjQAAABoAAACEAAAAEAAAAHgAAAAOAAAAaAAAABQAAABiAAAAHAAAAFZVRUxPIERFTCBWSUVOVE/uAAAAJAAAAPgAAAAgAAAAAgEAABwAAAAOAQAAEgAAABwBAAAcAAAAJgEAACAAAAAyAQAAJAAAAD4BAAAgAAAASgEAABwAAABSRUdBVEEgREUgTlVCRVMAggUQAA4AAACSAAAAGAAAAIIFEAAOAAAAjAAAABIAAACCBRAADgAAACkAAAASAAAAggUQAA4AAAArAAAAFgAAAIIFEAAOAAAAJQAAABIAAACCBRAADgAAACYAAAASAAAAggUQAA4AAAAbAAAAEgAAAEFsZGVhIFJhw616IOKAoiBYIHRhbGFkcmEsIFkgcGxhbnRhIGVucmVkYWRlcmFzLCBCIERhc2gsIOKWsiBoYWJsYSBjb24gbG9zIGFsZGVhbm9zAHEDEAAQAAAAqgAAABwAAABxAxAAEAAAALEAAAAWAAAAJAAAACEAAAAeAAAAGwAAAHEDEAAQAAAA3wAAABYAAAAMAAAAIgAAABIAAAAgAAAAGAAAAB0AAAAeAAAAGwAAACQAAAAYAAAAKgAAABYAAAAwAAAAEwAAADYAAAARAAAAQUxERUEgUkHDjVpBTFRBUiBDRU5UUkFMQ09QQSBERUwgw4FSQk9MR1JVVEEgREVMIEVSTUlUQcORT0NBVkVSTkEgQ1JJU1RBTEZPTkRPIENSSVNUQUxBQ0FOVElMQURPIEVTVEUAAABxAxAAEAAAAG0BAAAXAAAAQk9TUVVFIEVTVEVUT1BPIFJFWSBUQUxBRFJPwqFCaWVudmVuaWRvIGEgQWxkZWEgUmHDrXosIGpvdmVuIHBsb21lcm8hU2VpcyBmcmFnbWVudG9zIGR1ZXJtZW4gYmFqbyB5IHNvYnJlIGxhIHRpZXJyYS5TaSBicmlsbGFuIGxvcyBzZWlzLCBlbCBUb3BvIFJleSBkZXNwZXJ0YXLDoS5FbCBBbHRhciBDZW50cmFsIGVzdMOhIGFsIGVzdGUgZGVsIMOhcmJvbCBnaWdhbnRlLlRvY2Eg4payIGNlcmNhIGRlIG5vc290cm9zIHBhcmEgc2VndWlyIGNoYXJsYW5kby6THhAAKgAAAL0eEAAvAAAA7B4QAC0AAAAZHxAAMgAAAEsfEAAxAAAAQUJVRUxPIFJBw41awqFIdXUtaHV1ISDilrIgcGFyYSBjb21wcmFyIGNvbiB0dXMgb3JiZXMuAACwHxAAKgAAAAEAAAAZAAAABAAAABQAAAACAAAAKAAAAAAAAAA3AAAAAwAAAEYAAABCw5pITyBUUlVFUVVFwqFFbCDDoXJib2wgZ2lnYW50ZSB0b2NhIGxhcyBudWJlcyFFbCBwb3pvIGRlIGxhIGFsZGVhIHN1ZW5hIGh1ZWNvLi4uIMKhcGlzb3TDqWFsbyFMYXMgZ3JpZXRhcyBzZSByb21wZW4gY29uIERhc2ggbyBQaXNvdMOzbi5EZSBub2NoZSBicmlsbGFuIGVzY2FsZXJhcyBkZSBsdWNpw6lybmFnYXMuAAAAGSAQACMAAAA8IBAAMAAAAGwgEAAqAAAAliAQACsAAABQSVBBTGEgcGllZHJhIGdyaXMgc8OzbG8gY2VkZSBhbCBUYWxhZHJvIGRlIERpYW1hbnRlLkxvIGhhbGxhcsOhcyBlbnRyZSBjcmlzdGFsZXMsIG3DoXMgYWJham8uQmFqbyBlc2EgY2F2ZXJuYSBoYXkgdW5hIGLDs3ZlZGEgc2VsbGFkYS4uLkVsIGxhZ28gc3VidGVycsOhbmVvIGd1YXJkYSB1biBmcmFnbWVudG8uAADoIBAAMQAAABkhEAApAAAAQiEQACsAAABtIRAAKQAAAEVSTUlUQcORT0NBUlJFUkEgREUgTEEgUFJBREVSQUFTQ0VOU08gREVMIMOBUkJPTEN1ZXZhIE9lc3RlQ2ltYSBkZWwgw4FyYm9sIEdpZ2FudGVTYWxhIFNlY3JldGEgZGUgbGFzIFJ1aW5hc0ZvbmRvIGRlbCBMYWdvIFN1YnRlcnLDoW5lb0Nvcm5pc2EgZGUgbGEgQ2F2ZXJuYSBDcmlzdGFsSXNsYSBkZWwgQWNhbnRpbGFkbwBxAxAAEAAAAE8CAAArAAAAcQMQABAAAABMAgAAKQAAAHEDEAAQAAAAPQIAABwAAABxAxAAEAAAADYCAAArAAAAcQMQABAAAAAxAgAALAAAAHEDEAAQAAAA0gEAABsAAABxAxAAEAAAAGABAAAYAAAAcQMQABAAAAAZAQAAFgAAAHEDEAAQAAAA2AAAABYAAABxAxAAEAAAAKUAAAAWAAAAcQMQABAAAACgAAAAFgAAAHEDEAAQAAAAkgAAABIAAABxAxAAEAAAAG0AAAAWAAAAcQMQABAAAACNAAAAGgAAAHEDEAAQAAAAFAAAAC8AAABxAxAAEAAAABAAAAANAAAAcQMQABAAAAAsAAAADAAAAHEDEAAQAAAAOgAAABgAAABxAxAAEAAAADsAAAAQAAAAcQMQABAAAAAyAAAARAAAAE11ZWxsZSBPZXN0ZSDigKIgWSBpbnZpZXJ0ZSBwb2xvIChvcHVlc3RvcyBhdHJhZW4pLCBYIHB1bHNvLCDilrwgZW4gZWwgYWlyZTogc2lzbW9NVUVMTEUgT0VTVEVQTEFUQUZPUk1BIENFTlRSQUxGw4FCUklDQU1VRUxMRSBERSBBQ0VST0FSUkVDSUZFIEFMVE9MQUJPUkFUT1JJTyBIVU5ESURPQsOTVkVEQSBNQUdOw4lUSUNBTsOaQ0xFTyBMRVZJQVTDgU5CSVAuIEJpZW52ZW5pZG8gYSBsYSBGb3NhIE1hZ27DqXRpY2EuUG9sb3Mgb3B1ZXN0b3MgYXRyYWVuLiBJZ3VhbGVzIHRlIGxhbnphbi5QdWxzYSBZIHRvY2FuZG8gdW4gaW3DoW4gZGUgdHUgY29sb3I6IMKhc2FsdG8hTGFzIGJ1cmJ1amFzIHJlY2FyZ2FuIHR1IG94w61nZW5vIGJham8gZWwgbWFyLkJJUC4gRWwgTGV2aWF0w6FuIHPDs2xvIHN1ZnJlIGNvbiBlbCBwb2xvIG9wdWVzdG8uAAB6JBAAJQAAAJ8kEAApAAAAyCQQAC4AAAD2JBAALgAAACQlEAAyAAAAVU5JREFEIFItMELCoUNoaXNwYXMhIOKWsiBwYXJhIGNvbXByYXIgcmVwdWVzdG9zLgAAAIslEAAmAAAAAQAAABkAAAAGAAAAIwAAAAIAAAAoAAAAAAAAADcAAAADAAAARgAAAE1FQ8OBTklDQSBWT0xUSUHCoUVuIGVsIHRlY2hvIGRlIGxhIGbDoWJyaWNhIGhheSBhbGdvIHJhcm8hRGljZW4gcXVlIGhheSB1biBsYWJvcmF0b3JpbyBiYWpvIGVsIG1hci5FbiBsYSBmb3NhIGFiaXNhbCBubyBzZSB2ZSBuYWRhLi4uIMKhYnJyciEAAPQlEAArAAAAHyYQACkAAABIJhAAKgAAAENISVNQQVNlbnNvcjogY3VldmEgZGUgY29yYWwgY29uIGdyaWV0YSBhbCBzdXJlc3RlLlJlY29tZW5kYWNpw7NuOiBUYW5xdWUgZGUgT3jDrWdlbm8gYW50ZXMgZGUgYnVjZWFyLgAAkiYQAC0AAAC/JhAAMwAAAEZBUk8tOQAAIAAAABsAAAAuAAAAFQAAADwAAAAPAAAATAAAAAsAAABcAAAAEQAAAGwAAAALAAAAfAAAAAcAAACMAAAADQAAAFJBTExZIE1BR07DiVRJQ08sAQAAOgAAACIBAABGAAAAFAEAAFIAAAAGAQAAWAAAAPYAAABiAAAA5gAAAGgAAADSAAAAYAAAAMQAAABUAAAASU5NRVJTScOTTiBBQklTQUxJbcOhbiBBbGZhQsOzdmVkYSBNYWduw6l0aWNhSW50ZXJpb3IgZGUgbGEgRsOhYnJpY2FCYWpvIGVsIEFycmVjaWZlIENvcmFsaW5vTGFib3JhdG9yaW8gSHVuZGlkb0ZvbmRvIGRlIGxhIEZvc2EgQWJpc2FsAPUCEAARAAAA5gAAABgAAAD1AhAAEQAAAOMAAAAYAAAA9QIQABEAAADgAAAAGAAAAPUCEAARAAAALwAAABIAAAD1AhAAEQAAACsAAAASAAAA9QIQABEAAAAsAAAAEgAAAHBsb21lcm8tcmVpbm9zLXJ1c3QgMy4wLjAAAAAAAMBBAADAQQAA0EEAANBBAACwQQAA4EEAAMBBAADAQQAA4EEAAMBBAACwQQAAsEEAAMBBAACQQQAAsEEAANBBAACgQQAAoEEAAJBBAACwQQAAwEEAAKBBAgAAAAEAAAACAAAAAgAAAAIAAAACAAAAAQAAAAEAAAADAAAAAgAAAAIAAAAEAAAACQAAAAoAAAAHAAAAdhQQAHoUEACDFBAAjRQQAAkAAAANAAAAEAAAAGASEABpEhAAdhIQAAUAAAAFAAAACQAAAAgAAAAEAAAA6QsQAGAUEABlFBAAbhQQAAwUEAAEAAAABQAAAAQAAAAGAAAABQAAAAQAAAAFAAAAAwAAAAYAAAAGAAAABwAAACkSEAAtEhAAMhIQADYSEAA8EhAAQRIQAEUSEABKEhAATRIQAFMSEABZEhAABQAAAAMAAAAGAAAAGQsQAB4LEAAhCxAAAwAAAAcAAAAFAAAABAAAAAUAAAAPAAAADgAAABAAAAAPAAAADgAAAAkAAAAPAAAAhhIQAIkSEACODxAAkBIQAJQSEACZEhAAqBIQALYSEADGEhAA1RIQAOMSEADsEhAABQAAAAMAAAAIAAAABgAAAAUAAAAEAAAA+xIQAAATEAADExAACxMQABETEAAWExAABwAAAAcAAAAEAAAABAAAAAUAAAAFAAAABgAAAAQAAAAIAAAABQAAAAcAAAAKAAAABAAAAAYAAAAEAAAABwAAAAQAAAAGAAAABgAAAAcAAAC6ExAAwRMQAMgTEADMExAA0BMQANUTEADaExAA4BMQAOQTEADsExAA8RMQAPgTEAACFBAABhQQAAwUEAAQFBAAFxQQABsUEAAhFBAAJxQQAA8AAAAMAAAACgAAAAoAAAAKAAAACQAAAAkAAACZEhAAfhMQAIoTEACUExAAnhMQAKgTEACxExAADgAAAA8AAAAOAAAACgAAABEAAAANAAAAEQAAABoTEAAoExAANxMQAEUTEABPExAAYBMQAG0TEAAAAAAABAAAAAQAAAAHAAAACAAAAAwAAAAEAAAACQAAAAoAAAALAAAAAAAAAAgAAAAEAAAADAAAAA0AAAAOAAAADwAAABAAAAAQAAAABAAAABEAAAASAAAAEwAAABQAAABc9ulf3AL2ufHBcGzyYcEkSv4MNHFP91/fOOR5Jf4cdGFzc2VydGlvbiBmYWlsZWQ6IHBzaXplID49IHNpemUgKyBtaW5fb3ZlcmhlYWQAAKUGEAAqAAAAsQQAAAkAAABhc3NlcnRpb24gZmFpbGVkOiBwc2l6ZSA8PSBzaXplICsgbWF4X292ZXJoZWFkAAClBhAAKgAAALcEAAANAAAAcndsb2NrIG92ZXJmbG93ZWQgcmVhZCBsb2Nrc2EEEABdAAAAFQAAACwAAAAAAAAACAAAAAQAAAAVAAAACAAAAAwAAAAEAAAAFgAAAHJ3bG9jayBoYXMgbm90IGJlZW4gbG9ja2VkIGZvciByZWFkaW5nAABhBBAAXQAAAD4AAAAJAAAASGFzaCB0YWJsZSBjYXBhY2l0eSBvdmVyZmxvdyICEAAmAAAAJAAAACgAAABjYXBhY2l0eSBvdmVyZmxvdwAAAPwFEABQAAAAHAAAAAUAAAAXAAAADAAAAAQAAAAYAAAAGQAAABo=");
  base64DecodeToExistingUint8Array(bufferView, 1060232, "AQAAABsAAABhIGZvcm1hdHRpbmcgdHJhaXQgaW1wbGVtZW50YXRpb24gcmV0dXJuZWQgYW4gZXJyb3Igd2hlbiB0aGUgdW5kZXJseWluZyBzdHJlYW0gZGlkIG5vdAAArAIQAEgAAACPAgAADgAAAEVycm9yMDEyMzQ1Njc4OWFiY2RlZgAAAAAAAAAEAAAABAAAAB8AAABhc3NlcnRpb24gZmFpbGVkOiBwYXJ0cy5sZW4oKSA+PSA0YXNzZXJ0aW9uIGZhaWxlZDogYnVmLmxlbigpID49IE1BWF9TSUdfRElHSVRTLStOYU5pbmYwMC4wZTAwRTBhc3NlcnRpb24gZmFpbGVkOiBidWYubGVuKCkgPj0gbWF4bGVuAAAATQYQAFcAAACLAgAADQAAABsDEABVAAAALgAAAAkAAABhc3NlcnRpb24gZmFpbGVkOiBvdGhlciA+IDBhc3NlcnRpb24gZmFpbGVkOiBub2JvcnJvdwAAAC8FEABSAAAAhAEAAAEAAABhc3NlcnRpb24gZmFpbGVkOiBkaWdpdHMgPCA0MDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDBjYWxsZWQgYE9wdGlvbjo6dW53cmFwKClgIG9uIGEgYE5vbmVgIHZhbHVlPT0hPW1hdGNoZXMwMDAxMDIwMzA0MDUwNjA3MDgwOTEwMTExMjEzMTQxNTE2MTcxODE5MjAyMTIyMjMyNDI1MjYyNzI4MjkzMDMxMzIzMzM0MzUzNjM3MzgzOTQwNDE0MjQzNDQ0NTQ2NDc0ODQ5NTA1MTUyNTM1NDU1NTY1NzU4NTk2MDYxNjI2MzY0NjU2NjY3Njg2OTcwNzE3MjczNzQ3NTc2Nzc3ODc5ODA4MTgyODM4NDg1ODY4Nzg4ODk5MDkxOTI5Mzk0OTU5Njk3OTg5OS5hdHRlbXB0IHRvIGRpdmlkZSBieSB6ZXJvYXR0ZW1wdCB0byBjYWxjdWxhdGUgdGhlIHJlbWFpbmRlciB3aXRoIGEgZGl2aXNvciBvZiB6ZXJvYXNzZXJ0aW9uIGZhaWxlZDogIWJ1Zi5pc19lbXB0eSgpAE0GEABXAAAAtwAAAAUAAABhc3NlcnRpb24gZmFpbGVkOiBidWZbMF0gPiBiJzAnAE0GEABXAAAAuAAAAAUAAABNBhAAVwAAALkAAAAFAAAATQYQAFcAAAAJAQAABQAAAE0GEABXAAAACgEAAAUAAABlRWUtRS0AAN9FGj0DzxrmwfvM/gAAAADKxprHF/5wq9z71P4AAAAAT9y8vvyxd//2+9z+AAAAAAzWa0HvkVa+Efzk/gAAAAA8/H+QrR/QjSz87P4AAAAAg5pVMShcUdNG/PT+AAAAALXJpq2PrHGdYfz8/gAAAADLi+4jdyKc6nv8BP8AAAAAbVN4QJFJzK6W/Az/AAAAAFfOtl15EjyCsfwU/wAAAAA3VvtNNpQQwsv8HP8AAAAAT5hIOG/qlpDm/CT/AAAAAMc6giXLhXTXAP0s/wAAAAD0l7+Xzc+GoBv9NP8AAAAA5awqF5gKNO81/Tz/AAAAAI6yNSr7ZziyUP1E/wAAAAA7P8bS39TIhGv9TP8AAAAAus3TGidE3cWF/VT/AAAAAJbJJbvOn2uToP1c/wAAAACEpWJ9JGys27r9ZP8AAAAA9tpfDVhmq6PV/Wz/AAAAACbxw96T+OLz7/10/wAAAAC4gP+qqK21tQr+fP8AAAAAi0p8bAVfYocl/oT/AAAAAFMwwTRg/7zJP/6M/wAAAABVJrqRjIVOllr+lP8AAAAAvX4pcCR3+d90/pz/AAAAAI+45bifvd+mj/6k/wAAAACUfXSIz1+p+Kn+rP8AAAAAz5uoj5NwRLnE/rT/AAAAAGsVD7/48AiK3/68/wAAAAC2MTFlVSWwzfn+xP8AAAAArH970MbiP5kU/8z/AAAAAAY7KyrEEFzkLv/U/wAAAADTknNpmSQkqkn/3P8AAAAADsoAg/K1h/1j/+T/AAAAAOsaEZJkCOW8fv/s/wAAAADMiFBvCcy8jJn/9P8AAAAALGUZ4lgXt9Gz//z/");
  base64DecodeToExistingUint8Array(bufferView, 1061838, "QJzO/wQ=");
  base64DecodeToExistingUint8Array(bufferView, 1061852, "EKXU6Oj/DAAAAAAAAABirMXreK0DABQAAAAAAIQJlPh4OT+BHgAcAAAAAACzFQfJe86XwDgAJAAAAAAAcFzqe84yfo9TACwAAAAAAGiA6aukONLVbQA0AAAAAABFIpoXJidPn4gAPAAAAAAAJ/vE1DGiY+2iAEQAAAAAAKityIw4Zd6wvQBMAAAAAADbZasajgjHg9gAVAAAAAAAmh1xQvkdXcTyAFwAAAAAAFjnG6YsaU2SDQFkAAAAAADqjXAaZO4B2icBbAAAAAAASnfvmpmjbaJCAXQAAAAAAIVrfbR7eAnyXAF8AAAAAAB3GN15oeRUtHcBhAAAAAAAwsWbW5KGW4aSAYwAAAAAAD1dlsjFUzXIrAGUAAAAAACzoJf6XLQqlccBnAAAAAAA41+gmb2fRt7hAaQAAAAAACWMOds0wpul/AGsAAAAAABcn5ijcprG9hYCtAAAAAAAzr7pVFO/3LcxArwAAAAAAOJBIvIX8/yITALEAAAAAACleFzTm84gzGYCzAAAAAAA31Mhe/NaFpiBAtQAAAAAADowH5fctaDimwLcAAAAAACWs+NcU9HZqLYC5AAAAAAAPESnpNl8m/vQAuwAAAAAABBEpKdMTHa76wL0AAAAAAAanEC2746riwYD/AAAAAAALIRXphDvH9AgAwQBAAAAACkxkenlpBCbOwMMAQAAAACdDJyh+5sQ51UDFAEAAAAAKfQ7YtkgKKxwAxwBAAAAAIXPp3peS0SAiwMkAQAAAAAt3awDQOQhv6UDLAEAAAAAj/9EXi+cZ47AAzQBAAAAAEG4jJydFzPU2gM8AQAAAACpG+O0ktsZnvUDRAEAAAAA2Xffum6/lusPBEwBAAAAAGFzc2VydGlvbiBmYWlsZWQ6IGQubWFudCA+IDBJAhAAYgAAAN4BAAAFAAAAYXNzZXJ0aW9uIGZhaWxlZDogZC5tYW50IDwgKDEgPDwgNjEpSQIQAGIAAADfAQAABQAAAEkCEABiAAAA4AEAAAUAAABJAhAAYgAAAH8AAAAVAAAASQIQAGIAAAA1AgAAEQAAAEkCEABiAAAAOAIAAAkAAABJAhAAYgAAAG4CAAAJAAAASQIQAGIAAACrAAAABQAAAGFzc2VydGlvbiBmYWlsZWQ6IGQubWludXMgPiAwAAAASQIQAGIAAACsAAAABQAAAGFzc2VydGlvbiBmYWlsZWQ6IGQucGx1cyA+IDBJAhAAYgAAAK0AAAAFAAAASQIQAGIAAACwAAAABQAAAGFzc2VydGlvbiBmYWlsZWQ6IGQubWFudCArIGQucGx1cyA8ICgxIDw8IDYxKQAAAEkCEABiAAAAsQAAAAUAAABJAhAAYgAAAAwBAAARAAAASQIQAGIAAAAPAQAACQAAAEkCEABiAAAAQgEAAAkAAABhc3NlcnRpb24gZmFpbGVkOiBkLm1hbnQuY2hlY2tlZF9zdWIoZC5taW51cykuaXNfc29tZSgpAEkCEABiAAAArwAAAAUAAABhc3NlcnRpb24gZmFpbGVkOiBkLm1hbnQuY2hlY2tlZF9hZGQoZC5wbHVzKS5pc19zb21lKCkAAEkCEABiAAAArgAAAAUAAADLBBAAYwAAAA0BAAAFAAAAywQQAGMAAAAOAQAABQAAAMsEEABjAAAADwEAAAUAAADLBBAAYwAAAHQBAAAkAAAAywQQAGMAAAB5AQAALwAAAMsEEABjAAAAhgEAABIAAADLBBAAYwAAAGgBAAANAAAAywQQAGMAAABOAQAAIgAAAMsEEABjAAAAEQEAAAUAAADLBBAAYwAAABABAAAFAAAAywQQAGMAAAB4AAAABQAAAMsEEABjAAAAeQAAAAUAAADLBBAAYwAAAHoAAAAFAAAAywQQAGMAAAB9AAAABQAAAMsEEABjAAAAxAAAAAkAAADLBBAAYwAAAP0AAAANAAAAywQQAGMAAAAEAQAAEgAAAMsEEABjAAAAfAAAAAUAAADLBBAAYwAAAHsAAAAFAAAAAQAAAAoAAABkAAAA6AMAABAnAACghgEAQEIPAICWmAAA4fUFAMqaO8Fv8oYjAAAAge+shVtBbS3uBAAAAR9qv2TtOG7tl6fa9Pk/6QNPGAABPpUuCZnfA/04FQ8v5HQj7PXP0wjcBMTasM28GX8zpgMmH+lOAgAAAXwumFuH075yn9nYhy8VEsZQ3mtwbkrPD9iV1W5xsiawZsatJDYVHVrTQjwOVP9jwHNVzBfv+WXyKLxV98fcgNztbvTO79xf91MFAEkCEABiAAAA8QIAACYAAABJAhAAYgAAAOUCAAAmAAAASQIQAGIAAADOAgAAJgAAADB4MDEyMzQ1Njc4OUFCQ0RFRmZhbHNldHJ1ZQCYLxAAmi8QAJwvEAACAAAAAgAAAAcAAAADAAAABAAAAAQAAAAGAAAAg/miAERObgD8KRUA0VcnAN009QBi28AAPJmVAEGQQwBjUf4Au96rALdhxQA6biQA0k1CAEkG4AAJ6i4AHJLRAOsd/gApsRwA6D6nAPU1ggBEuy4AnOmEALQmcABBfl8A1pE5AFODOQCc9DkAi1+EACj5vQD4HzsA3v+XAA+YBQARL+8AClqLAG0fbQDPfjYACcsnAEZPtwCeZj8ALepfALondQDl68cAPXvxAPc5BwCSUooA+2vqAB+xXwAIXY0AMANWAHv8RgDwq2sAILzPADb0mgDjqR0AXmGRAAgb5gCFmWUAoBRfAI1AaACA2P8AJ3NNAAYGMQDKVhUAyahzAHviYABrjMAAAAAAAAAAAED7Ifk/AAAAAC1EdD4AAACAmEb4PAAAAGBRzHg7AAAAgIMb8DkAAABAICV6OAAAAIAiguM2AAAAAB3zaTUAAIA/AADAPwAAAADcz9E1AAAAAADAFT8=");
  base64DecodeToExistingUint8Array(bufferView, 1064032, "AQ==");
  base64DecodeToExistingUint8Array(bufferView, 1064044, "AQ==");
}

  var scratchBuffer = new ArrayBuffer(16);
  var i32ScratchView = new Int32Array(scratchBuffer);
  var f32ScratchView = new Float32Array(scratchBuffer);
  var f64ScratchView = new Float64Array(scratchBuffer);
  
  function wasm2js_scratch_store_i32(index, value) {
    i32ScratchView[index] = value;
  }
      
  function wasm2js_scratch_load_f64() {
    return f64ScratchView[0];
  }
      function wasm2js_trap() { throw new Error('abort'); }

  function wasm2js_scratch_store_f32(value) {
    f32ScratchView[2] = value;
  }
      
  function wasm2js_scratch_load_i32(index) {
    return i32ScratchView[index];
  }
      
  function wasm2js_scratch_load_f32() {
    return f32ScratchView[2];
  }
      
function asmFunc(imports) {
 var buffer = new ArrayBuffer(1114112);
 var HEAP8 = new Int8Array(buffer);
 var HEAP16 = new Int16Array(buffer);
 var HEAP32 = new Int32Array(buffer);
 var HEAPU8 = new Uint8Array(buffer);
 var HEAPU16 = new Uint16Array(buffer);
 var HEAPU32 = new Uint32Array(buffer);
 var HEAPF32 = new Float32Array(buffer);
 var HEAPF64 = new Float64Array(buffer);
 var Math_imul = Math.imul;
 var Math_fround = Math.fround;
 var Math_abs = Math.abs;
 var Math_clz32 = Math.clz32;
 var Math_min = Math.min;
 var Math_max = Math.max;
 var Math_floor = Math.floor;
 var Math_ceil = Math.ceil;
 var Math_trunc = Math.trunc;
 var Math_sqrt = Math.sqrt;
 var global$0 = 1048576;
 var __wasm_intrinsics_temp_i64 = 0;
 var __wasm_intrinsics_temp_i64$hi = 0;
 var i64toi32_i32$HIGH_BITS = 0;
 function $0($0_1, $1_1, $2_1, $3_1, $4_1) {
  var $5_1 = 0;
  $1($0_1, $1_1, $2_1);
  $5_1 = HEAP32[$0_1 + 8 >> 2];
  if (($5_1 | 0) == HEAP32[$0_1 >> 2]) {
   $2($0_1, $5_1, 1, 1, 1)
  }
  $2_1 = $5_1 + 1 | 0;
  HEAP32[$0_1 + 8 >> 2] = $2_1;
  $1_1 = HEAP32[$0_1 + 4 >> 2];
  HEAP8[$5_1 + $1_1 | 0] = 34;
  if (($3_1 | 0) != ($4_1 | 0)) {
   while (1) {
    $5_1 = HEAPU8[$3_1 + 20 | 0];
    if (HEAP32[$0_1 >> 2] == ($2_1 | 0)) {
     $2($0_1, $2_1, 1, 1, 1);
     $1_1 = HEAP32[$0_1 + 4 >> 2];
    }
    HEAP8[$1_1 + $2_1 | 0] = $5_1 ? 49 : 48;
    $2_1 = $2_1 + 1 | 0;
    HEAP32[$0_1 + 8 >> 2] = $2_1;
    $3_1 = $3_1 + 24 | 0;
    if (($4_1 | 0) != ($3_1 | 0)) {
     continue
    }
    break;
   }
  }
  if (HEAP32[$0_1 >> 2] - $2_1 >>> 0 <= 1) {
   $2($0_1, $2_1, 2, 1, 1);
   $2_1 = HEAP32[$0_1 + 8 >> 2];
  }
  HEAP32[$0_1 + 8 >> 2] = $2_1 + 2;
  $0_1 = HEAP32[$0_1 + 4 >> 2] + $2_1 | 0;
  HEAP8[$0_1 | 0] = 34;
  HEAP8[$0_1 + 1 | 0] = 44;
 }
 
 function $1($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0;
  $4_1 = HEAP32[$0_1 >> 2];
  $6_1 = HEAP32[$0_1 + 8 >> 2];
  if (($4_1 | 0) == ($6_1 | 0)) {
   $2($0_1, $6_1, 1, 1, 1);
   $4_1 = HEAP32[$0_1 >> 2];
  }
  $3_1 = $6_1 + 1 | 0;
  HEAP32[$0_1 + 8 >> 2] = $3_1;
  $5_1 = HEAP32[$0_1 + 4 >> 2];
  HEAP8[$6_1 + $5_1 | 0] = 34;
  block1 : {
   block : {
    if ($4_1 - $3_1 >>> 0 < $2_1 >>> 0) {
     $2($0_1, $3_1, $2_1, 1, 1);
     $4_1 = HEAP32[$0_1 >> 2];
     $5_1 = HEAP32[$0_1 + 4 >> 2];
     $3_1 = HEAP32[$0_1 + 8 >> 2];
     break block;
    }
    if (!$2_1) {
     break block1
    }
   }
   if (!$2_1) {
    break block1
   }
   $159($3_1 + $5_1 | 0, $1_1, $2_1);
  }
  $2_1 = $2_1 + $3_1 | 0;
  HEAP32[$0_1 + 8 >> 2] = $2_1;
  if ($4_1 - $2_1 >>> 0 <= 1) {
   $2($0_1, $2_1, 2, 1, 1);
   $5_1 = HEAP32[$0_1 + 4 >> 2];
   $2_1 = HEAP32[$0_1 + 8 >> 2];
  }
  HEAP32[$0_1 + 8 >> 2] = $2_1 + 2;
  $0_1 = $2_1 + $5_1 | 0;
  HEAP8[$0_1 | 0] = 34;
  HEAP8[$0_1 + 1 | 0] = 58;
 }
 
 function $2($0_1, $1_1, $2_1, $3_1, $4_1) {
  var $5_1 = 0;
  $5_1 = global$0 - 16 | 0;
  global$0 = $5_1;
  $11($5_1 + 8 | 0, $0_1, $1_1, $2_1, $3_1, $4_1);
  $0_1 = HEAP32[$5_1 + 8 >> 2];
  if (($0_1 | 0) != -1) {
   $117($0_1, HEAP32[$5_1 + 12 >> 2]);
   wasm2js_trap();
  }
  global$0 = $5_1 + 16 | 0;
 }
 
 function $3() {
  var $0_1 = 0, $1_1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0;
  $6_1 = global$0 - 16 | 0;
  global$0 = $6_1;
  if (HEAPU8[1064096] != 3) {
   HEAP32[$6_1 >> 2] = 1064056;
   HEAP32[$6_1 + 4 >> 2] = $6_1 + 15;
   HEAP32[$6_1 + 8 >> 2] = $6_1;
   $0_1 = $6_1 + 8 | 0;
   $1_1 = global$0 - 32 | 0;
   global$0 = $1_1;
   block4 : {
    block : {
     block3 : {
      block1 : {
       switch (HEAPU8[1064096] - 2 | 0) {
       default:
        HEAP8[1064096] = 2;
        $0_1 = HEAP32[$0_1 >> 2];
        $2_1 = HEAP32[$0_1 >> 2];
        HEAP32[$0_1 >> 2] = 0;
        if (!$2_1) {
         break block3
        }
        if (HEAPU8[1064128] != 1) {
         $5_1 = global$0 - 16 | 0;
         global$0 = $5_1;
         $4_1 = global$0 - 16 | 0;
         global$0 = $4_1;
         HEAP8[$4_1 + 15 | 0] = 0;
         $3_1 = $92(1, 1);
         if (!$3_1) {
          $120(1, 1);
          wasm2js_trap();
         }
         HEAP32[$5_1 >> 2] = $4_1 + 15;
         HEAP32[$5_1 + 4 >> 2] = 0;
         HEAP32[$5_1 + 8 >> 2] = $3_1;
         HEAP32[$5_1 + 12 >> 2] = 0;
         $95($3_1, 1);
         global$0 = $4_1 + 16 | 0;
         $3_1 = HEAP32[$5_1 >> 2];
         $7_1 = HEAP32[$5_1 + 4 >> 2];
         $0_1 = HEAP32[$5_1 + 8 >> 2];
         $4_1 = HEAP32[$5_1 + 12 >> 2];
         if (HEAPU8[1064128] == 2) {
          $132(1050750, 125, 1050812);
          wasm2js_trap();
         }
         HEAP8[1064128] = 1;
         HEAP32[266030] = $0_1;
         HEAP32[266031] = $4_1;
         HEAP32[266028] = $3_1;
         HEAP32[266029] = $7_1;
         global$0 = $5_1 + 16 | 0;
        }
        $0_1 = HEAP32[266029];
        $7_1 = $0_1;
        $3_1 = HEAP32[266028];
        $4_1 = $3_1 + 1 | 0;
        $0_1 = $4_1 ? $0_1 : $0_1 + 1 | 0;
        HEAP32[266028] = $4_1;
        HEAP32[266029] = $0_1;
        $0_1 = HEAP32[266031];
        HEAP32[$2_1 + 32 >> 2] = HEAP32[266030];
        HEAP32[$2_1 + 36 >> 2] = $0_1;
        HEAP32[$2_1 + 24 >> 2] = $3_1;
        HEAP32[$2_1 + 28 >> 2] = $7_1;
        HEAP8[$2_1 | 0] = 0;
        $0_1 = HEAP32[262711];
        $3_1 = HEAP32[262710];
        HEAP8[$1_1 + 16 | 0] = $3_1;
        HEAP8[$1_1 + 17 | 0] = $3_1 >>> 8;
        HEAP8[$1_1 + 18 | 0] = $3_1 >>> 16;
        HEAP8[$1_1 + 19 | 0] = $3_1 >>> 24;
        HEAP8[$1_1 + 20 | 0] = $0_1;
        HEAP8[$1_1 + 21 | 0] = $0_1 >>> 8;
        HEAP8[$1_1 + 22 | 0] = $0_1 >>> 16;
        HEAP8[$1_1 + 23 | 0] = $0_1 >>> 24;
        $0_1 = HEAPU8[$1_1 + 13 | 0] | HEAPU8[$1_1 + 14 | 0] << 8 | (HEAPU8[$1_1 + 15 | 0] << 16 | HEAPU8[$1_1 + 16 | 0] << 24);
        $5_1 = 0;
        $3_1 = $5_1 | (HEAPU8[$1_1 + 9 | 0] | HEAPU8[$1_1 + 10 | 0] << 8 | (HEAPU8[$1_1 + 11 | 0] << 16 | HEAPU8[$1_1 + 12 | 0] << 24));
        HEAP8[$2_1 + 1 | 0] = $3_1;
        HEAP8[$2_1 + 2 | 0] = $3_1 >>> 8;
        HEAP8[$2_1 + 3 | 0] = $3_1 >>> 16;
        HEAP8[$2_1 + 4 | 0] = $3_1 >>> 24;
        HEAP8[$2_1 + 5 | 0] = $0_1;
        HEAP8[$2_1 + 6 | 0] = $0_1 >>> 8;
        HEAP8[$2_1 + 7 | 0] = $0_1 >>> 16;
        HEAP8[$2_1 + 8 | 0] = $0_1 >>> 24;
        $0_1 = HEAP32[262713];
        $4_1 = $0_1;
        $3_1 = HEAP32[262712];
        HEAP8[$1_1 + 24 | 0] = $3_1;
        HEAP8[$1_1 + 25 | 0] = $3_1 >>> 8;
        HEAP8[$1_1 + 26 | 0] = $3_1 >>> 16;
        HEAP8[$1_1 + 27 | 0] = $3_1 >>> 24;
        HEAP8[$1_1 + 28 | 0] = $0_1;
        HEAP8[$1_1 + 29 | 0] = $0_1 >>> 8;
        HEAP8[$1_1 + 30 | 0] = $0_1 >>> 16;
        HEAP8[$1_1 + 31 | 0] = $0_1 >>> 24;
        $0_1 = HEAPU8[$1_1 + 21 | 0] | HEAPU8[$1_1 + 22 | 0] << 8 | (HEAPU8[$1_1 + 23 | 0] << 16 | HEAPU8[$1_1 + 24 | 0] << 24);
        $7_1 = HEAPU8[$1_1 + 17 | 0] | HEAPU8[$1_1 + 18 | 0] << 8 | (HEAPU8[$1_1 + 19 | 0] << 16 | HEAPU8[$1_1 + 20 | 0] << 24);
        HEAP8[$2_1 + 9 | 0] = $7_1;
        HEAP8[$2_1 + 10 | 0] = $7_1 >>> 8;
        HEAP8[$2_1 + 11 | 0] = $7_1 >>> 16;
        HEAP8[$2_1 + 12 | 0] = $7_1 >>> 24;
        HEAP8[$2_1 + 13 | 0] = $0_1;
        HEAP8[$2_1 + 14 | 0] = $0_1 >>> 8;
        HEAP8[$2_1 + 15 | 0] = $0_1 >>> 16;
        HEAP8[$2_1 + 16 | 0] = $0_1 >>> 24;
        HEAP8[$2_1 + 16 | 0] = $3_1;
        HEAP8[$2_1 + 17 | 0] = $3_1 >>> 8;
        HEAP8[$2_1 + 18 | 0] = $3_1 >>> 16;
        HEAP8[$2_1 + 19 | 0] = $3_1 >>> 24;
        HEAP8[$2_1 + 20 | 0] = $4_1;
        HEAP8[$2_1 + 21 | 0] = $4_1 >>> 8;
        HEAP8[$2_1 + 22 | 0] = $4_1 >>> 16;
        HEAP8[$2_1 + 23 | 0] = $4_1 >>> 24;
        HEAP8[1064096] = 3;
        break;
       case 0:
        break block;
       case 1:
        break block1;
       };
      }
      global$0 = $1_1 + 32 | 0;
      break block4;
     }
     $127(1060717, 43, 1050856);
     wasm2js_trap();
    }
    $132(1050694, 113, 1050636);
    wasm2js_trap();
   }
  }
  global$0 = $6_1 + 16 | 0;
 }
 
 function $4($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0;
  $5_1 = HEAP32[$0_1 + 12 >> 2];
  $3_1 = $5_1 ^ 1885693026;
  $7_1 = $3_1;
  $4_1 = HEAP32[$0_1 + 8 >> 2];
  $10_1 = HEAP32[$1_1 >> 2];
  $1_1 = $4_1 ^ $10_1 ^ 2037671283;
  $2_1 = __wasm_rotl_i64($1_1, $3_1, 16);
  $3_1 = HEAP32[$0_1 >> 2];
  $0_1 = HEAP32[$0_1 + 4 >> 2];
  $6_1 = $0_1;
  $0_1 = ($0_1 ^ 1819895653) + $7_1 | 0;
  $9_1 = $1_1;
  $1_1 = $3_1 ^ 1852142177;
  $8_1 = $9_1 + $1_1 | 0;
  $2_1 = $2_1 ^ $8_1;
  $7_1 = $1_1 >>> 0 > $8_1 >>> 0 ? $0_1 + 1 | 0 : $0_1;
  $1_1 = $7_1 ^ i64toi32_i32$HIGH_BITS;
  $11_1 = __wasm_rotl_i64($2_1, $1_1, 21);
  $9_1 = i64toi32_i32$HIGH_BITS;
  $5_1 = $5_1 ^ 1685025377;
  $0_1 = $5_1 + ($6_1 ^ 1936682341) | 0;
  $6_1 = $2_1;
  $13_1 = $4_1 ^ 1852075885;
  $3_1 = $3_1 ^ 1886610805;
  $4_1 = $13_1 + $3_1 | 0;
  $3_1 = $4_1 >>> 0 < $3_1 >>> 0 ? $0_1 + 1 | 0 : $0_1;
  $2_1 = __wasm_rotl_i64($4_1, $3_1, 32);
  $6_1 = $6_1 + $2_1 | 0;
  $0_1 = i64toi32_i32$HIGH_BITS + $1_1 | 0;
  $0_1 = $2_1 >>> 0 > $6_1 >>> 0 ? $0_1 + 1 | 0 : $0_1;
  $2_1 = $6_1 ^ $11_1;
  $1_1 = $9_1;
  $9_1 = $0_1;
  $1_1 = $1_1 ^ $0_1;
  $12_1 = __wasm_rotl_i64($2_1, $1_1, 16);
  $11_1 = i64toi32_i32$HIGH_BITS;
  $0_1 = $8_1;
  $13_1 = __wasm_rotl_i64($13_1, $5_1, 13) ^ $4_1;
  $8_1 = $13_1;
  $4_1 = $0_1 + $8_1 | 0;
  $5_1 = $3_1 ^ i64toi32_i32$HIGH_BITS;
  $0_1 = $5_1 + $7_1 | 0;
  $7_1 = $2_1;
  $3_1 = $4_1 >>> 0 < $8_1 >>> 0 ? $0_1 + 1 | 0 : $0_1;
  $2_1 = __wasm_rotl_i64($4_1, $3_1, 32) ^ 255;
  $8_1 = $7_1 + $2_1 | 0;
  $0_1 = i64toi32_i32$HIGH_BITS + $1_1 | 0;
  $0_1 = $2_1 >>> 0 > $8_1 >>> 0 ? $0_1 + 1 | 0 : $0_1;
  $2_1 = $8_1 ^ $12_1;
  $7_1 = $0_1;
  $1_1 = $0_1 ^ $11_1;
  $12_1 = __wasm_rotl_i64($2_1, $1_1, 21);
  $11_1 = i64toi32_i32$HIGH_BITS;
  $5_1 = __wasm_rotl_i64($13_1, $5_1, 17) ^ $4_1;
  $6_1 = $6_1 ^ $10_1;
  $4_1 = $5_1 + $6_1 | 0;
  $10_1 = i64toi32_i32$HIGH_BITS ^ $3_1;
  $0_1 = $10_1 + ($9_1 ^ 67108864) | 0;
  $9_1 = $2_1;
  $3_1 = $4_1 >>> 0 < $6_1 >>> 0 ? $0_1 + 1 | 0 : $0_1;
  $2_1 = __wasm_rotl_i64($4_1, $3_1, 32);
  $6_1 = $9_1 + $2_1 | 0;
  $0_1 = i64toi32_i32$HIGH_BITS + $1_1 | 0;
  $0_1 = $2_1 >>> 0 > $6_1 >>> 0 ? $0_1 + 1 | 0 : $0_1;
  $2_1 = $6_1 ^ $12_1;
  $9_1 = $0_1;
  $1_1 = $0_1 ^ $11_1;
  $12_1 = __wasm_rotl_i64($2_1, $1_1, 16);
  $11_1 = i64toi32_i32$HIGH_BITS;
  $5_1 = __wasm_rotl_i64($5_1, $10_1, 13) ^ $4_1;
  $4_1 = $8_1 + $5_1 | 0;
  $10_1 = i64toi32_i32$HIGH_BITS ^ $3_1;
  $0_1 = $7_1 + $10_1 | 0;
  $7_1 = $2_1;
  $3_1 = $4_1 >>> 0 < $8_1 >>> 0 ? $0_1 + 1 | 0 : $0_1;
  $2_1 = __wasm_rotl_i64($4_1, $3_1, 32);
  $8_1 = $7_1 + $2_1 | 0;
  $0_1 = i64toi32_i32$HIGH_BITS + $1_1 | 0;
  $0_1 = $2_1 >>> 0 > $8_1 >>> 0 ? $0_1 + 1 | 0 : $0_1;
  $2_1 = $8_1 ^ $12_1;
  $7_1 = $0_1;
  $1_1 = $0_1 ^ $11_1;
  $12_1 = __wasm_rotl_i64($2_1, $1_1, 21);
  $11_1 = i64toi32_i32$HIGH_BITS;
  $5_1 = __wasm_rotl_i64($5_1, $10_1, 17) ^ $4_1;
  $4_1 = $6_1 + $5_1 | 0;
  $10_1 = i64toi32_i32$HIGH_BITS ^ $3_1;
  $0_1 = $9_1 + $10_1 | 0;
  $9_1 = $2_1;
  $3_1 = $4_1 >>> 0 < $6_1 >>> 0 ? $0_1 + 1 | 0 : $0_1;
  $2_1 = __wasm_rotl_i64($4_1, $3_1, 32);
  $6_1 = $9_1 + $2_1 | 0;
  $0_1 = i64toi32_i32$HIGH_BITS + $1_1 | 0;
  $0_1 = $2_1 >>> 0 > $6_1 >>> 0 ? $0_1 + 1 | 0 : $0_1;
  $2_1 = $6_1 ^ $12_1;
  $9_1 = $0_1;
  $1_1 = $0_1 ^ $11_1;
  $13_1 = __wasm_rotl_i64($2_1, $1_1, 16);
  $12_1 = i64toi32_i32$HIGH_BITS;
  $10_1 = __wasm_rotl_i64($5_1, $10_1, 13);
  $11_1 = $3_1 ^ i64toi32_i32$HIGH_BITS;
  $0_1 = $7_1 + $11_1 | 0;
  $5_1 = $4_1 ^ $10_1;
  $4_1 = $8_1 + $5_1 | 0;
  $0_1 = $4_1 >>> 0 < $8_1 >>> 0 ? $0_1 + 1 | 0 : $0_1;
  $3_1 = $0_1;
  $7_1 = __wasm_rotl_i64($4_1, $0_1, 32);
  $2_1 = $7_1 + $2_1 | 0;
  $0_1 = i64toi32_i32$HIGH_BITS + $1_1 | 0;
  $1_1 = $2_1 >>> 0 < $7_1 >>> 0 ? $0_1 + 1 | 0 : $0_1;
  $10_1 = __wasm_rotl_i64($2_1 ^ $13_1, $1_1 ^ $12_1, 21);
  $8_1 = i64toi32_i32$HIGH_BITS;
  $7_1 = __wasm_rotl_i64($5_1, $11_1, 17);
  $0_1 = $3_1 ^ i64toi32_i32$HIGH_BITS;
  $3_1 = $4_1 ^ $7_1;
  $7_1 = __wasm_rotl_i64($3_1, $0_1, 13);
  $4_1 = i64toi32_i32$HIGH_BITS;
  $0_1 = $0_1 + $9_1 | 0;
  $3_1 = $3_1 + $6_1 | 0;
  $0_1 = $3_1 >>> 0 < $6_1 >>> 0 ? $0_1 + 1 | 0 : $0_1;
  $9_1 = $3_1 ^ $7_1;
  $0_1 = $0_1 ^ $4_1;
  $4_1 = __wasm_rotl_i64($9_1, $0_1, 17) ^ $10_1;
  $3_1 = i64toi32_i32$HIGH_BITS ^ $8_1;
  $0_1 = $0_1 + $1_1 | 0;
  $1_1 = $2_1 + $9_1 | 0;
  $0_1 = $1_1 >>> 0 < $2_1 >>> 0 ? $0_1 + 1 | 0 : $0_1;
  $1_1 = __wasm_rotl_i64($1_1, $0_1, 32) ^ $4_1 ^ $1_1;
  i64toi32_i32$HIGH_BITS = $0_1 ^ (i64toi32_i32$HIGH_BITS ^ $3_1);
  return $1_1;
 }
 
 function $5($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0;
  if (!HEAP32[$0_1 + 12 >> 2]) {
   return 0
  }
  $6_1 = HEAP32[$0_1 + 4 >> 2];
  $4_1 = $4($0_1 + 16 | 0, $1_1);
  $5_1 = $6_1 & $4_1;
  $9_1 = __wasm_i64_mul(((i64toi32_i32$HIGH_BITS & 33554431) << 7 | $4_1 >>> 25) & 127, 0, 16843009, 16843009);
  $10_1 = i64toi32_i32$HIGH_BITS;
  $11_1 = HEAP32[$1_1 >> 2];
  $7_1 = HEAP32[$0_1 >> 2];
  while (1) {
   block : {
    $1_1 = $5_1 + $7_1 | 0;
    $4_1 = HEAPU8[$1_1 | 0] | HEAPU8[$1_1 + 1 | 0] << 8 | (HEAPU8[$1_1 + 2 | 0] << 16 | HEAPU8[$1_1 + 3 | 0] << 24);
    $3_1 = $9_1 ^ $4_1;
    $2_1 = $3_1 ^ -1;
    $12_1 = $3_1 - 16843009 | 0;
    $1_1 = HEAPU8[$1_1 + 4 | 0] | HEAPU8[$1_1 + 5 | 0] << 8 | (HEAPU8[$1_1 + 6 | 0] << 16 | HEAPU8[$1_1 + 7 | 0] << 24);
    $0_1 = $10_1 ^ $1_1;
    $0_1 = ($0_1 ^ -1) & $0_1 - (($3_1 >>> 0 < 16843009) + 16843009 | 0) & -2139062144;
    $3_1 = $0_1;
    $2_1 = $2_1 & $12_1 & -2139062144;
    if ($0_1 | $2_1) {
     while (1) {
      $0_1 = $7_1 + Math_imul((__wasm_ctz_i64($2_1, $3_1) >>> 3 | 0) + $5_1 & $6_1, -680) | 0;
      if (HEAP32[$0_1 - 680 >> 2] == ($11_1 | 0)) {
       break block
      }
      $0_1 = $3_1 & $3_1 - !$2_1;
      $3_1 = $0_1;
      $2_1 = $2_1 & $2_1 - 1;
      if ($0_1 | $2_1) {
       continue
      }
      break;
     }
    }
    $0_1 = 0;
    if ($4_1 << 1 & $4_1 & -2139062144 | ($1_1 << 1 | $4_1 >>> 31) & $1_1 & -2139062144) {
     break block
    }
    $8_1 = $8_1 + 8 | 0;
    $5_1 = $8_1 + $5_1 & $6_1;
    continue;
   }
   break;
  };
  return $0_1 ? $0_1 - 672 | 0 : 0;
 }
 
 function $6($0_1) {
  var $1_1 = 0, $2_1 = 0, $3_1 = 0;
  $10($0_1 + 96 | 0, 1, 1);
  $10($0_1 + 108 | 0, 1, 1);
  $10($0_1 + 120 | 0, 1, 1);
  $10($0_1 + 132 | 0, 1, 1);
  $10($0_1 + 144 | 0, 2, 2);
  $10($0_1 + 156 | 0, 4, 72);
  $10($0_1 + 168 | 0, 4, 28);
  $10($0_1 + 180 | 0, 4, 24);
  $10($0_1 + 192 | 0, 4, 24);
  $10($0_1 + 204 | 0, 4, 16);
  $10($0_1 + 216 | 0, 4, 24);
  $10($0_1 + 228 | 0, 4, 12);
  $10($0_1 + 240 | 0, 4, 24);
  $3_1 = $0_1 + 252 | 0;
  $1_1 = $3_1;
  $2_1 = HEAP32[$1_1 + 8 >> 2];
  if ($2_1) {
   $1_1 = HEAP32[$1_1 + 4 >> 2];
   while (1) {
    $10($1_1, 4, 8);
    $10($1_1 + 12 | 0, 4, 8);
    $1_1 = $1_1 + 52 | 0;
    $2_1 = $2_1 - 1 | 0;
    if ($2_1) {
     continue
    }
    break;
   };
  }
  $10($3_1, 4, 52);
  $3_1 = $0_1 + 264 | 0;
  $1_1 = $3_1;
  $2_1 = HEAP32[$1_1 + 8 >> 2];
  if ($2_1) {
   $1_1 = HEAP32[$1_1 + 4 >> 2];
   while (1) {
    $10($1_1, 4, 8);
    $1_1 = $1_1 + 52 | 0;
    $2_1 = $2_1 - 1 | 0;
    if ($2_1) {
     continue
    }
    break;
   };
  }
  $10($3_1, 4, 52);
  $10($0_1 + 276 | 0, 4, 20);
  $10($0_1 + 288 | 0, 4, 12);
  $10($0_1 + 300 | 0, 4, 36);
  $10($0_1 + 312 | 0, 1, 1);
  $10($0_1 + 324 | 0, 4, 12);
  $10($0_1 + 336 | 0, 4, 12);
  $10($0_1 + 348 | 0, 4, 4);
  $10($0_1 + 360 | 0, 4, 4);
  $10($0_1 + 372 | 0, 4, 12);
  $2_1 = $0_1 + 384 | 0;
  $0_1 = $2_1;
  $1_1 = HEAP32[$0_1 + 8 >> 2];
  if ($1_1) {
   $0_1 = HEAP32[$0_1 + 4 >> 2];
   while (1) {
    $10($0_1, 1, 1);
    $0_1 = $0_1 + 24 | 0;
    $1_1 = $1_1 - 1 | 0;
    if ($1_1) {
     continue
    }
    break;
   };
  }
  $10($2_1, 4, 24);
 }
 
 function $7($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0;
  $5_1 = HEAP32[$1_1 + 4 >> 2];
  $4_1 = HEAP32[$1_1 >> 2];
  $3_1 = $5_1 - $4_1 | 0;
  $2_1 = HEAP32[$0_1 + 8 >> 2];
  if ($3_1 >>> 0 > HEAP32[$0_1 >> 2] - $2_1 >>> 0) {
   $2($0_1, $2_1, $3_1, 8, 40);
   $2_1 = HEAP32[$0_1 + 8 >> 2];
  }
  if (($4_1 | 0) != ($5_1 | 0)) {
   $3_1 = Math_imul($3_1, 40);
   if ($3_1) {
    $159(HEAP32[$0_1 + 4 >> 2] + Math_imul($2_1, 40) | 0, (Math_imul($4_1, 40) + $1_1 | 0) + 8 | 0, $3_1)
   }
   $2_1 = ($2_1 - $4_1 | 0) + $5_1 | 0;
  }
  HEAP32[$0_1 + 8 >> 2] = $2_1;
 }
 
 function $8($0_1, $1_1, $2_1, $3_1, $4_1) {
  var $5_1 = 0;
  $5_1 = $0_1;
  $0_1 = __wasm_i64_mul($4_1, 0, $1_1, 0);
  block2 : {
   block3 : {
    block1 : {
     block : {
      if (i64toi32_i32$HIGH_BITS) {
       break block
      }
      $4_1 = $0_1;
      if ($4_1 >>> 0 > -2147483648 - $3_1 >>> 0) {
       break block
      }
      if ($4_1) {
       break block1
      }
      HEAP32[$5_1 + 8 >> 2] = $3_1;
      HEAP32[$5_1 + 4 >> 2] = 0;
      $0_1 = 0;
      break block2;
     }
     HEAP32[$5_1 + 4 >> 2] = 0;
     break block3;
    }
    block4 : {
     if (!$2_1) {
      $0_1 = $92($4_1, $3_1);
      break block4;
     }
     block5 : {
      if ($3_1 >>> 0 >= 9) {
       $0_1 = $93($3_1, $4_1);
       break block5;
      }
      $0_1 = $94($4_1);
     }
     block6 : {
      if (!$0_1) {
       break block6
      }
      if (!(HEAPU8[$0_1 - 4 | 0] & 3)) {
       break block6
      }
      if (!$4_1) {
       break block6
      }
      $160($0_1, 0, $4_1);
     }
    }
    if (!$0_1) {
     HEAP32[$5_1 + 8 >> 2] = $4_1;
     HEAP32[$5_1 + 4 >> 2] = $3_1;
     break block3;
    }
    HEAP32[$5_1 + 8 >> 2] = $0_1;
    HEAP32[$5_1 + 4 >> 2] = $1_1;
    $0_1 = 0;
    break block2;
   }
   $0_1 = 1;
  }
  HEAP32[$5_1 >> 2] = $0_1;
 }
 
 function $9($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0;
  $2_1 = global$0 - 16 | 0;
  global$0 = $2_1;
  $8($2_1 + 4 | 0, $1_1, 1, 1, 1);
  $3_1 = HEAP32[$2_1 + 8 >> 2];
  if (HEAP32[$2_1 + 4 >> 2]) {
   $117($3_1, HEAP32[$2_1 + 12 >> 2]);
   wasm2js_trap();
  }
  $4_1 = HEAP32[$2_1 + 12 >> 2];
  HEAP32[$0_1 + 8 >> 2] = $1_1;
  HEAP32[$0_1 + 4 >> 2] = $4_1;
  HEAP32[$0_1 >> 2] = $3_1;
  global$0 = $2_1 + 16 | 0;
 }
 
 function $10($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0;
  $3_1 = global$0 - 16 | 0;
  global$0 = $3_1;
  $4_1 = $3_1 + 12 | 0;
  block : {
   if (!$2_1) {
    break block
   }
   $5_1 = HEAP32[$0_1 >> 2];
   if (!$5_1) {
    break block
   }
   HEAP32[$3_1 + 12 >> 2] = $1_1;
   $6_1 = Math_imul($2_1, $5_1);
   $2_1 = HEAP32[$0_1 + 4 >> 2];
   $4_1 = $3_1 + 8 | 0;
  }
  HEAP32[$4_1 >> 2] = $6_1;
  block1 : {
   if (!HEAP32[$3_1 + 12 >> 2]) {
    break block1
   }
   $0_1 = HEAP32[$3_1 + 8 >> 2];
   if (!$0_1) {
    break block1
   }
   $95($2_1, $0_1);
  }
  global$0 = $3_1 + 16 | 0;
 }
 
 function $11($0_1, $1_1, $2_1, $3_1, $4_1, $5_1) {
  var $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0, $14_1 = 0;
  $7_1 = global$0 - 16 | 0;
  global$0 = $7_1;
  $11_1 = !$5_1;
  block : {
   if ($11_1) {
    break block
   }
   $9_1 = $3_1;
   $3_1 = $2_1 + $3_1 | 0;
   if ($9_1 >>> 0 > $3_1 >>> 0) {
    break block
   }
   $9_1 = $7_1 + 4 | 0;
   $2_1 = global$0 - 16 | 0;
   global$0 = $2_1;
   $12_1 = 1;
   $6_1 = 4;
   $10_1 = HEAP32[$1_1 >> 2];
   $8_1 = $10_1 << 1;
   $3_1 = $3_1 >>> 0 > $8_1 >>> 0 ? $3_1 : $8_1;
   $8_1 = ($5_1 | 0) == 1 ? 8 : $5_1 >>> 0 < 1025 ? 4 : 1;
   $13_1 = $3_1 >>> 0 > $8_1 >>> 0 ? $3_1 : $8_1;
   $3_1 = __wasm_i64_mul($5_1, 0, $13_1, 0);
   block7 : {
    block1 : {
     if (i64toi32_i32$HIGH_BITS) {
      break block1
     }
     if (-2147483648 - $4_1 >>> 0 < $3_1 >>> 0) {
      break block1
     }
     $6_1 = 0;
     $14_1 = $2_1 + 12 | 0;
     block2 : {
      if ($11_1) {
       break block2
      }
      if (!$10_1) {
       break block2
      }
      HEAP32[$2_1 + 12 >> 2] = $4_1;
      $6_1 = Math_imul($5_1, $10_1);
      $5_1 = HEAP32[$1_1 + 4 >> 2];
      $14_1 = $2_1 + 8 | 0;
     }
     HEAP32[$14_1 >> 2] = $6_1;
     block6 : {
      block5 : {
       block4 : {
        block3 : {
         if (HEAP32[$2_1 + 12 >> 2]) {
          $6_1 = HEAP32[$2_1 + 8 >> 2];
          if (!$6_1) {
           if ($3_1) {
            break block3
           }
           $5_1 = $4_1;
           break block4;
          }
          $5_1 = $87($5_1, $6_1, $4_1, $3_1);
          break block4;
         }
         if ($3_1) {
          break block3
         }
         $5_1 = $4_1;
         break block5;
        }
        $5_1 = $92($3_1, $4_1);
       }
       if ($5_1) {
        break block5
       }
       HEAP32[$9_1 + 4 >> 2] = $4_1;
       break block6;
      }
      HEAP32[$9_1 + 4 >> 2] = $5_1;
      $12_1 = 0;
     }
     $6_1 = 8;
     break block7;
    }
    $3_1 = 0;
   }
   HEAP32[$6_1 + $9_1 >> 2] = $3_1;
   HEAP32[$9_1 >> 2] = $12_1;
   global$0 = $2_1 + 16 | 0;
   if (HEAP32[$7_1 + 4 >> 2] == 1) {
    $8_1 = HEAP32[$7_1 + 12 >> 2];
    $6_1 = HEAP32[$7_1 + 8 >> 2];
    break block;
   }
   $2_1 = HEAP32[$7_1 + 8 >> 2];
   HEAP32[$1_1 >> 2] = $13_1;
   HEAP32[$1_1 + 4 >> 2] = $2_1;
   $6_1 = -1;
  }
  HEAP32[$0_1 + 4 >> 2] = $8_1;
  HEAP32[$0_1 >> 2] = $6_1;
  global$0 = $7_1 + 16 | 0;
 }
 
 function $12($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = Math_fround(0);
  block : {
   if (HEAP32[$0_1 + 444 >> 2] > 0) {
    break block
   }
   if (HEAP32[$0_1 + 504 >> 2] > 0) {
    break block
   }
   if (HEAP32[$0_1 + 480 >> 2] > 0) {
    break block
   }
   if (HEAP8[$0_1 + 662 | 0] & 1) {
    break block
   }
   HEAP32[$0_1 + 444 >> 2] = 75;
   HEAP8[$0_1 + 516 | 0] = 0;
   HEAP8[$0_1 + 510 | 0] = 0;
   HEAP32[$0_1 + 416 >> 2] = -1061158912;
   HEAP8[$0_1 + 513 | 0] = 0;
   HEAP32[$0_1 + 436 >> 2] = HEAP32[$0_1 + 436 >> 2] - 1;
   $7_1 = Math_fround(HEAPF32[$0_1 + 396 >> 2] + Math_fround(HEAPF32[$0_1 + 404 >> 2] * Math_fround(.5)));
   HEAPF32[$0_1 + 412 >> 2] = $7_1 < $2_1 ? Math_fround(-5.0) : Math_fround(5.0);
   $2_1 = HEAPF32[$0_1 + 592 >> 2];
   $2_1 = $2_1 != $2_1 ? Math_fround(6.0) : $2_1;
   HEAPF32[$0_1 + 592 >> 2] = $2_1 > Math_fround(6.0) ? $2_1 : Math_fround(6.0);
   $13($0_1, 0, $7_1, Math_fround(HEAPF32[$0_1 + 400 >> 2] + Math_fround(HEAPF32[$0_1 + 408 >> 2] * Math_fround(.5))), 3, 12);
   $4_1 = HEAP32[$1_1 + 8 >> 2];
   if (($4_1 | 0) == HEAP32[$1_1 >> 2]) {
    $14($1_1)
   }
   $5_1 = $4_1 + 1 | 0;
   HEAP32[$1_1 + 8 >> 2] = $5_1;
   $6_1 = HEAP32[$1_1 + 4 >> 2];
   $3_1 = $6_1 + Math_imul($4_1, 40) | 0;
   HEAP32[$3_1 + 8 >> 2] = 5;
   HEAP32[$3_1 + 4 >> 2] = 1050914;
   HEAP32[$3_1 >> 2] = 1;
   block2 : {
    block1 : {
     if (HEAP32[$0_1 + 436 >> 2] > 0) {
      $0_1 = 10;
      $3_1 = 1050919;
      if (HEAP32[$1_1 >> 2] == ($5_1 | 0)) {
       break block1
      }
      break block2;
     }
     HEAP32[$0_1 + 416 >> 2] = -1056964608;
     HEAP32[$0_1 + 504 >> 2] = 80;
     $3_1 = HEAP32[$0_1 >> 2];
     HEAP32[$0_1 >> 2] = 0;
     HEAP32[$0_1 + 616 >> 2] = HEAP32[$0_1 + 616 >> 2] + 1;
     block3 : {
      if (($3_1 | 0) != 1) {
       break block3
      }
      $3_1 = HEAP32[$0_1 + 4 >> 2];
      if ($3_1 >>> 0 >= HEAPU32[$0_1 + 272 >> 2]) {
       break block3
      }
      $0_1 = HEAP32[$0_1 + 268 >> 2] + Math_imul($3_1, 52) | 0;
      if (HEAPU8[$0_1 + 48 | 0] != 1) {
       break block3
      }
      HEAP8[$0_1 + 48 | 0] = 0;
      HEAP32[$0_1 + 40 >> 2] = 0;
      HEAP32[$0_1 + 44 >> 2] = 90;
     }
     $0_1 = 3;
     $3_1 = 1050929;
     if (HEAP32[$1_1 >> 2] != ($5_1 | 0)) {
      break block2
     }
    }
    $14($1_1);
    $6_1 = HEAP32[$1_1 + 4 >> 2];
   }
   HEAP32[$1_1 + 8 >> 2] = $4_1 + 2;
   $1_1 = Math_imul($5_1, 40) + $6_1 | 0;
   HEAP32[$1_1 + 8 >> 2] = $0_1;
   HEAP32[$1_1 + 4 >> 2] = $3_1;
   HEAP32[$1_1 >> 2] = 0;
  }
 }
 
 function $13($0_1, $1_1, $2_1, $3_1, $4_1, $5_1) {
  var $6_1 = 0, $7_1 = 0;
  $6_1 = HEAP32[$0_1 + 380 >> 2];
  if ($6_1 >>> 0 <= 47) {
   $7_1 = $0_1 + 372 | 0;
   if (HEAP32[$7_1 >> 2] == ($6_1 | 0)) {
    $17($7_1)
   }
   HEAP32[$0_1 + 380 >> 2] = $6_1 + 1;
   $0_1 = HEAP32[$0_1 + 376 >> 2] + Math_imul($6_1, 12) | 0;
   HEAP8[$0_1 + 10 | 0] = $5_1;
   HEAP8[$0_1 + 9 | 0] = $4_1;
   HEAP8[$0_1 + 8 | 0] = $1_1;
   HEAPF32[$0_1 + 4 >> 2] = $3_1;
   HEAPF32[$0_1 >> 2] = $2_1;
  }
 }
 
 function $14($0_1) {
  var $1_1 = 0;
  $1_1 = global$0 - 16 | 0;
  global$0 = $1_1;
  $11($1_1 + 8 | 0, $0_1, HEAP32[$0_1 >> 2], 1, 8, 40);
  $0_1 = HEAP32[$1_1 + 8 >> 2];
  if (($0_1 | 0) != -1) {
   $117($0_1, HEAP32[$1_1 + 12 >> 2]);
   wasm2js_trap();
  }
  global$0 = $1_1 + 16 | 0;
 }
 
 function $15($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = Math_fround(0), $5_1 = Math_fround(0), $6_1 = Math_fround(0), $7_1 = Math_fround(0), $8_1 = Math_fround(0), $9_1 = Math_fround(0), $10_1 = 0;
  $2_1 = global$0 - 32 | 0;
  global$0 = $2_1;
  block : {
   if (HEAPU32[$0_1 + 200 >> 2] <= $1_1 >>> 0) {
    break block
   }
   $3_1 = HEAP32[$0_1 + 196 >> 2] + Math_imul($1_1, 24) | 0;
   if (HEAPU8[$3_1 + 20 | 0] != 1) {
    break block
   }
   if (HEAP8[$0_1 + 662 | 0] & 1) {
    break block
   }
   HEAP8[$0_1 + 516 | 0] = 0;
   HEAP32[$0_1 + 412 >> 2] = 0;
   HEAP32[$0_1 + 416 >> 2] = 0;
   HEAP8[$0_1 + 513 | 0] = 0;
   HEAP8[$0_1 + 510 | 0] = 0;
   HEAP32[$0_1 + 480 >> 2] = 0;
   HEAP32[$0_1 + 564 >> 2] = $1_1;
   $6_1 = HEAPF32[$3_1 + 16 >> 2];
   $7_1 = HEAPF32[$0_1 + 408 >> 2];
   $4_1 = Math_fround($6_1 - $7_1);
   HEAPF32[$0_1 + 400 >> 2] = $4_1;
   HEAPF32[$0_1 + 500 >> 2] = $4_1;
   $8_1 = HEAPF32[$3_1 + 12 >> 2];
   $9_1 = Math_fround(HEAPF32[$0_1 + 404 >> 2] * Math_fround(.5));
   $5_1 = Math_fround(Math_fround($8_1 - $9_1) + Math_fround(26.0));
   HEAPF32[$0_1 + 396 >> 2] = $5_1;
   HEAPF32[$0_1 + 588 >> 2] = Math_fround($4_1 + Math_fround($7_1 * Math_fround(.5))) + Math_fround(-190.0);
   HEAPF32[$0_1 + 496 >> 2] = $5_1;
   HEAPF32[$0_1 + 584 >> 2] = Math_fround($9_1 + $5_1) + Math_fround(-320.0);
   $1_1 = HEAP32[$3_1 + 4 >> 2];
   HEAP32[$2_1 + 4 >> 2] = HEAP32[$3_1 >> 2];
   HEAP32[$2_1 + 8 >> 2] = $1_1;
   HEAP32[$2_1 + 28 >> 2] = 1;
   HEAP32[$2_1 + 24 >> 2] = $2_1 + 4;
   $1_1 = $2_1 + 12 | 0;
   $121($1_1, 1049074, $2_1 + 24 | 0);
   $16($0_1, HEAP32[$2_1 + 16 >> 2], HEAP32[$2_1 + 20 >> 2], 180);
   $10_1 = 1;
   $10($1_1, 1, 1);
   $13($0_1, 1, $8_1, Math_fround($6_1 + Math_fround(-24.0)), 1, 20);
   $1_1 = HEAP32[$0_1 >> 2];
   HEAP32[$0_1 >> 2] = 0;
   if (($1_1 | 0) != 1) {
    break block
   }
   $1_1 = HEAP32[$0_1 + 4 >> 2];
   if ($1_1 >>> 0 >= HEAPU32[$0_1 + 272 >> 2]) {
    break block
   }
   $0_1 = HEAP32[$0_1 + 268 >> 2] + Math_imul($1_1, 52) | 0;
   if (HEAPU8[$0_1 + 48 | 0] != 1) {
    break block
   }
   HEAP8[$0_1 + 48 | 0] = 0;
   HEAP32[$0_1 + 40 >> 2] = 0;
   HEAP32[$0_1 + 44 >> 2] = 90;
  }
  global$0 = $2_1 + 32 | 0;
  return $10_1;
 }
 
 function $16($0_1, $1_1, $2_1, $3_1) {
  var $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0;
  $4_1 = global$0 - 16 | 0;
  global$0 = $4_1;
  $8($4_1 + 4 | 0, $2_1, 0, 1, 1);
  $5_1 = HEAP32[$4_1 + 8 >> 2];
  if (HEAP32[$4_1 + 4 >> 2] != 1) {
   $6_1 = HEAP32[$4_1 + 12 >> 2];
   $7_1 = !$2_1;
   block : {
    if ($7_1) {
     break block
    }
    if ($7_1) {
     break block
    }
    $159($6_1, $1_1, $2_1);
   }
   $10($0_1 + 312 | 0, 1, 1);
   HEAP32[$0_1 + 596 >> 2] = $3_1;
   HEAP32[$0_1 + 320 >> 2] = $2_1;
   HEAP32[$0_1 + 316 >> 2] = $6_1;
   HEAP32[$0_1 + 312 >> 2] = $5_1;
   HEAP32[$0_1 + 600 >> 2] = HEAP32[$0_1 + 600 >> 2] + 1;
   global$0 = $4_1 + 16 | 0;
   return;
  }
  $117($5_1, HEAP32[$4_1 + 12 >> 2]);
  wasm2js_trap();
 }
 
 function $17($0_1) {
  var $1_1 = 0;
  $1_1 = global$0 - 16 | 0;
  global$0 = $1_1;
  $11($1_1 + 8 | 0, $0_1, HEAP32[$0_1 >> 2], 1, 4, 12);
  $0_1 = HEAP32[$1_1 + 8 >> 2];
  if (($0_1 | 0) != -1) {
   $117($0_1, HEAP32[$1_1 + 12 >> 2]);
   wasm2js_trap();
  }
  global$0 = $1_1 + 16 | 0;
 }
 
 function $18($0_1, $1_1, $2_1, $3_1, $4_1) {
  var $5_1 = 0, $6_1 = 0, $7_1 = Math_fround(0), $8_1 = 0;
  $5_1 = global$0 - 112 | 0;
  global$0 = $5_1;
  block : {
   if (HEAPU32[$0_1 + 164 >> 2] <= $2_1 >>> 0) {
    break block
   }
   $2_1 = HEAP32[$0_1 + 160 >> 2] + Math_imul($2_1, 72) | 0;
   if (HEAPU8[$2_1 + 66 | 0] != 1) {
    break block
   }
   if (HEAP32[$2_1 + 52 >> 2] > 0) {
    break block
   }
   HEAP32[$2_1 + 52 >> 2] = 14;
   HEAPF32[$2_1 + 20 >> 2] = $4_1 * Math_fround(3.5);
   $3_1 = HEAP32[$2_1 + 28 >> 2] - $3_1 | 0;
   HEAP32[$2_1 + 28 >> 2] = $3_1;
   $4_1 = Math_fround(HEAPF32[$2_1 + 8 >> 2] + Math_fround(HEAPF32[$2_1 + 16 >> 2] * Math_fround(.5)));
   $7_1 = Math_fround(HEAPF32[$2_1 + 4 >> 2] + Math_fround(HEAPF32[$2_1 + 12 >> 2] * Math_fround(.5)));
   if (($3_1 | 0) > 0) {
    $13($0_1, 0, $7_1, $4_1, 0, 6);
    $0_1 = HEAP32[$1_1 + 8 >> 2];
    if (($0_1 | 0) == HEAP32[$1_1 >> 2]) {
     $14($1_1)
    }
    HEAP32[$1_1 + 8 >> 2] = $0_1 + 1;
    $0_1 = HEAP32[$1_1 + 4 >> 2] + Math_imul($0_1, 40) | 0;
    HEAP32[$0_1 + 8 >> 2] = 4;
    HEAP32[$0_1 + 4 >> 2] = 1051868;
    HEAP32[$0_1 >> 2] = 0;
    break block;
   }
   HEAP32[$2_1 + 60 >> 2] = 1800;
   HEAP8[$2_1 + 66 | 0] = 0;
   HEAP32[$0_1 + 644 >> 2] = 90;
   $6_1 = HEAP32[$0_1 + 640 >> 2];
   $3_1 = $6_1 + 1 | 0;
   HEAP32[$0_1 + 640 >> 2] = $3_1;
   $8_1 = HEAPU8[$2_1 + 65 | 0];
   $2_1 = $6_1 >>> 0 > 2147483646 ? 1 : $3_1 >>> 0 >= 8 ? 8 : $3_1;
   HEAP32[$5_1 + 4 >> 2] = $2_1;
   $3_1 = Math_imul($2_1, 200);
   HEAP32[$5_1 + 8 >> 2] = $3_1;
   HEAP32[$0_1 + 572 >> 2] = $3_1 + HEAP32[$0_1 + 572 >> 2];
   HEAP32[$0_1 + 568 >> 2] = HEAP32[$0_1 + 568 >> 2] + 1;
   block1 : {
    if ($2_1 >>> 0 <= 1) {
     HEAP32[$5_1 + 28 >> 2] = 2;
     HEAP32[$5_1 + 24 >> 2] = $5_1 + 8;
     $48($5_1 + 12 | 0, 1048599, $5_1 + 24 | 0);
     $3_1 = 1;
     break block1;
    }
    HEAP32[$5_1 + 36 >> 2] = 2;
    HEAP32[$5_1 + 28 >> 2] = 2;
    HEAP32[$5_1 + 32 >> 2] = $5_1 + 4;
    HEAP32[$5_1 + 24 >> 2] = $5_1 + 8;
    $48($5_1 + 12 | 0, 1048576, $5_1 + 24 | 0);
    $3_1 = 7;
   }
   $25($0_1, $7_1, Math_fround($4_1 + Math_fround(-12.0)), HEAP32[$5_1 + 16 >> 2], HEAP32[$5_1 + 20 >> 2], $3_1);
   $13($0_1, 0, $7_1, $4_1, 16, 12);
   block2 : {
    if (($8_1 | 0) == 1) {
     break block2
    }
    if (HEAPU8[$0_1 + 669 | 0]) {
     break block2
    }
    if (__wasm_i64_urem(HEAP32[$0_1 + 88 >> 2], HEAP32[$0_1 + 92 >> 2], 3) | i64toi32_i32$HIGH_BITS) {
     break block2
    }
    $6_1 = $0_1;
    $3_1 = HEAP32[$0_1 + 464 >> 2];
    $0_1 = HEAP32[$0_1 + 460 >> 2] + 1 | 0;
    HEAP32[$6_1 + 460 >> 2] = ($0_1 | 0) > ($3_1 | 0) ? $3_1 : $0_1;
   }
   HEAP32[$5_1 + 80 >> 2] = 6;
   HEAP32[$5_1 + 76 >> 2] = 1050942;
   HEAP32[$5_1 + 72 >> 2] = 1;
   HEAP32[$5_1 + 40 >> 2] = 5;
   HEAP32[$5_1 + 36 >> 2] = 1051872;
   HEAP32[$5_1 + 32 >> 2] = 0;
   HEAP32[$5_1 + 24 >> 2] = 0;
   HEAP32[$5_1 + 28 >> 2] = 2;
   $7($1_1, $5_1 + 24 | 0);
   if ($2_1 >>> 0 > 2) {
    $0_1 = HEAP32[$1_1 + 8 >> 2];
    if (($0_1 | 0) == HEAP32[$1_1 >> 2]) {
     $14($1_1)
    }
    HEAP32[$1_1 + 8 >> 2] = $0_1 + 1;
    $0_1 = HEAP32[$1_1 + 4 >> 2] + Math_imul($0_1, 40) | 0;
    HEAP32[$0_1 + 8 >> 2] = 5;
    HEAP32[$0_1 + 4 >> 2] = 1051877;
    HEAP32[$0_1 >> 2] = 0;
   }
   $10($5_1 + 12 | 0, 1, 1);
  }
  global$0 = $5_1 + 112 | 0;
 }
 
 function $19($0_1, $1_1, $2_1, $3_1, $4_1) {
  var $5_1 = 0, $6_1 = Math_fround(0), $7_1 = 0, $8_1 = Math_fround(0), $9_1 = Math_fround(0), $10_1 = 0;
  $5_1 = global$0 - 96 | 0;
  global$0 = $5_1;
  block : {
   if (HEAPU8[$0_1 + 71 | 0] == 2) {
    break block
   }
   if (HEAPU8[$0_1 + 69 | 0] != 1) {
    break block
   }
   if (HEAP8[$0_1 + 70 | 0] & 1) {
    break block
   }
   if (HEAP32[$0_1 + 52 >> 2] > 0) {
    break block
   }
   $9_1 = Math_fround(HEAPF32[$0_1 + 16 >> 2] + Math_fround(HEAPF32[$0_1 + 24 >> 2] * Math_fround(.5)));
   $6_1 = HEAPF32[$0_1 + 20 >> 2];
   block1 : {
    $7_1 = HEAPU8[$0_1 + 68 | 0];
    if (($7_1 | 0) != 1) {
     if (($7_1 | 0) != 2) {
      break block1
     }
     if (HEAPU8[$0_1 + 66 | 0] != HEAPU8[$0_1 + 508 | 0]) {
      break block1
     }
     $25($0_1, $9_1, Math_fround($6_1 + Math_fround(-14.0)), 1051941, 23, 5);
     $0_1 = HEAP32[$1_1 + 8 >> 2];
     if (($0_1 | 0) == HEAP32[$1_1 >> 2]) {
      $14($1_1)
     }
     HEAP32[$1_1 + 8 >> 2] = $0_1 + 1;
     $0_1 = HEAP32[$1_1 + 4 >> 2] + Math_imul($0_1, 40) | 0;
     HEAP32[$0_1 + 8 >> 2] = 11;
     HEAP32[$0_1 + 4 >> 2] = 1051520;
     HEAP32[$0_1 >> 2] = 0;
     break block;
    }
    if (!$3_1) {
     break block1
    }
    $4_1 = $4_1 & 255;
    $3_1 = HEAPU8[$0_1 + 67 | 0];
    if (($4_1 | 0) == ($3_1 | 0)) {
     HEAP8[$0_1 + 67 | 0] = (($4_1 >>> 0) % 3 | 0) + 1;
     break block1;
    }
    $25($0_1, $9_1, Math_fround($6_1 + Math_fround(-14.0)), 1051964, 24, $3_1 >>> 0 < 4 ? 252120576 >>> ($3_1 << 3) | 0 : 0);
    $0_1 = HEAP32[$1_1 + 8 >> 2];
    if (($0_1 | 0) == HEAP32[$1_1 >> 2]) {
     $14($1_1)
    }
    HEAP32[$1_1 + 8 >> 2] = $0_1 + 1;
    $0_1 = HEAP32[$1_1 + 4 >> 2] + Math_imul($0_1, 40) | 0;
    HEAP32[$0_1 + 8 >> 2] = 11;
    HEAP32[$0_1 + 4 >> 2] = 1051520;
    HEAP32[$0_1 >> 2] = 0;
    break block;
   }
   HEAP32[$0_1 + 52 >> 2] = 26;
   $3_1 = HEAP32[$0_1 + 40 >> 2] - $2_1 | 0;
   HEAP32[$0_1 + 40 >> 2] = $3_1;
   $2_1 = 0;
   block2 : {
    if (HEAPU8[$0_1 + 64 | 0] != 1) {
     break block2
    }
    $2_1 = 0;
    if (($3_1 | 0) > (HEAP32[$0_1 + 44 >> 2] / 2 | 0)) {
     break block2
    }
    HEAP8[$0_1 + 64 | 0] = 2;
    $2_1 = 1;
   }
   $8_1 = HEAPF32[$0_1 + 592 >> 2];
   $8_1 = $8_1 != $8_1 ? Math_fround(7.0) : $8_1;
   HEAPF32[$0_1 + 592 >> 2] = $8_1 > Math_fround(7.0) ? $8_1 : Math_fround(7.0);
   $6_1 = Math_fround($6_1 + Math_fround(HEAPF32[$0_1 + 28 >> 2] * Math_fround(.5)));
   $13($0_1, 0, $9_1, $6_1, 1, 18);
   HEAP32[$5_1 + 64 >> 2] = 5;
   HEAP32[$5_1 + 60 >> 2] = 1050914;
   HEAP32[$5_1 + 56 >> 2] = 1;
   HEAP32[$5_1 + 24 >> 2] = 8;
   HEAP32[$5_1 + 20 >> 2] = 1051988;
   HEAP32[$5_1 + 16 >> 2] = 0;
   HEAP32[$5_1 + 8 >> 2] = 0;
   HEAP32[$5_1 + 12 >> 2] = 2;
   $7($1_1, $5_1 + 8 | 0);
   $3_1 = ($3_1 | 0) > 0;
   if (!($2_1 ? $3_1 : 0)) {
    if ($3_1) {
     break block
    }
    if (HEAPU8[$0_1 + 71 | 0] != 2) {
     HEAP8[$0_1 + 69 | 0] = 0;
     HEAP8[$0_1 + 70 | 0] = 1;
    }
    HEAP8[$0_1 + 659 | 0] = 1;
    HEAP32[$0_1 + 572 >> 2] = HEAP32[$0_1 + 572 >> 2] + 5e3;
    $2_1 = 0;
    $7_1 = $0_1 + 300 | 0;
    $4_1 = HEAP32[$7_1 + 8 >> 2];
    if ($4_1) {
     block3 : {
      $10_1 = HEAP32[$7_1 + 4 >> 2];
      $3_1 = $10_1 + 70 | 0;
      while (1) {
       if (!HEAPU8[$3_1 - 36 | 0]) {
        if ($4_1 >>> 0 > $2_1 + 1 >>> 0) {
         $4_1 = $4_1 + ($2_1 ^ -1) | 0;
         while (1) {
          if (HEAPU8[$3_1 | 0] == 1) {
           $159(Math_imul($2_1, 36) + $10_1 | 0, $3_1 - 34 | 0, 36);
           $2_1 = $2_1 + 1 | 0;
          }
          $3_1 = $3_1 + 36 | 0;
          $4_1 = $4_1 - 1 | 0;
          if ($4_1) {
           continue
          }
          break;
         };
        }
        HEAP32[$7_1 + 8 >> 2] = $2_1;
        break block3;
       }
       $3_1 = $3_1 + 36 | 0;
       $2_1 = $2_1 + 1 | 0;
       if (($4_1 | 0) != ($2_1 | 0)) {
        continue
       }
       break;
      };
     }
    }
    $13($0_1, 0, $9_1, $6_1, 2, 40);
    $13($0_1, 4, $9_1, $6_1, 1, 24);
    HEAP32[$0_1 + 592 >> 2] = 1094713344;
    $16($0_1, 1052041, 52, 400);
    HEAP32[$5_1 + 64 >> 2] = 7;
    HEAP32[$5_1 + 60 >> 2] = 1050959;
    HEAP32[$5_1 + 56 >> 2] = 1;
    HEAP32[$5_1 + 24 >> 2] = 11;
    HEAP32[$5_1 + 20 >> 2] = 1052093;
    HEAP32[$5_1 + 16 >> 2] = 0;
    HEAP32[$5_1 + 8 >> 2] = 0;
    HEAP32[$5_1 + 12 >> 2] = 2;
    $7($1_1, $5_1 + 8 | 0);
    break block;
   }
   $16($0_1, 1051996, 36, 200);
   $0_1 = HEAP32[$1_1 + 8 >> 2];
   if (($0_1 | 0) == HEAP32[$1_1 >> 2]) {
    $14($1_1)
   }
   HEAP32[$1_1 + 8 >> 2] = $0_1 + 1;
   $0_1 = HEAP32[$1_1 + 4 >> 2] + Math_imul($0_1, 40) | 0;
   HEAP32[$0_1 + 8 >> 2] = 9;
   HEAP32[$0_1 + 4 >> 2] = 1052032;
   HEAP32[$0_1 >> 2] = 0;
  }
  global$0 = $5_1 + 96 | 0;
 }
 
 function $20($0_1) {
  var $1_1 = 0;
  $1_1 = global$0 - 16 | 0;
  global$0 = $1_1;
  $11($1_1 + 8 | 0, $0_1, HEAP32[$0_1 >> 2], 1, 4, 36);
  $0_1 = HEAP32[$1_1 + 8 >> 2];
  if (($0_1 | 0) != -1) {
   $117($0_1, HEAP32[$1_1 + 12 >> 2]);
   wasm2js_trap();
  }
  global$0 = $1_1 + 16 | 0;
 }
 
 function $21($0_1, $1_1) {
  var $2_1 = 0;
  $2_1 = HEAP32[$0_1 + 164 >> 2];
  if ($2_1 >>> 0 <= $1_1 >>> 0) {
   $135($1_1, $2_1, 1051916);
   wasm2js_trap();
  }
  return HEAPU8[(HEAP32[$0_1 + 160 >> 2] + Math_imul($1_1, 72) | 0) + 68 | 0] & (HEAPU8[$0_1 + 661 | 0] ^ -1) & 1;
 }
 
 function $22($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0;
  $3_1 = 3;
  block1 : {
   block : {
    if (($1_1 | 0) < 0) {
     break block
    }
    $4_1 = HEAP32[$0_1 + 524 >> 2];
    if (($4_1 | 0) <= ($1_1 | 0)) {
     break block
    }
    if (HEAP32[$0_1 + 528 >> 2] <= ($2_1 | 0)) {
     break block
    }
    $3_1 = 0;
    if (($2_1 | 0) < 0) {
     break block
    }
    $1_1 = Math_imul($2_1, $4_1) + $1_1 | 0;
    $2_1 = HEAP32[$0_1 + 104 >> 2];
    if ($1_1 >>> 0 >= $2_1 >>> 0) {
     break block1
    }
    $3_1 = HEAPU8[$1_1 + HEAP32[$0_1 + 100 >> 2] | 0];
   }
   return $3_1;
  }
  $135($1_1, $2_1, 1051328);
  wasm2js_trap();
 }
 
 function $23($0_1, $1_1, $2_1, $3_1) {
  var $4_1 = 0, $5_1 = 0, $6_1 = Math_fround(0), $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0;
  $5_1 = global$0 - 96 | 0;
  global$0 = $5_1;
  $4_1 = $3_1;
  while (1) {
   $7_1 = $4_1;
   if (($4_1 | 0) > 0) {
    $4_1 = $4_1 - 1 | 0;
    if (($22($0_1, $2_1, $4_1) & 255) == 21) {
     continue
    }
   }
   break;
  };
  if (($22($0_1, $2_1, $7_1) & 255) == 21) {
   $6_1 = Math_fround(Math_fround(Math_fround($2_1 | 0) * Math_fround(32.0)) + Math_fround(16.0));
   while (1) {
    $4_1 = $7_1 + $8_1 | 0;
    $28($0_1, $2_1, $4_1, 0);
    $13($0_1, 5, $6_1, Math_fround(Math_fround(Math_fround($4_1 | 0) * Math_fround(32.0)) + Math_fround(16.0)), 10, 8);
    $8_1 = $8_1 + 1 | 0;
    if (($22($0_1, $2_1, $4_1 + 1 | 0) & 255) == 21) {
     continue
    }
    break;
   };
  }
  HEAP32[$5_1 + 16 >> 2] = -1;
  HEAP32[$5_1 + 20 >> 2] = 1;
  $6_1 = Math_fround(Math_fround(Math_fround($3_1 | 0) * Math_fround(32.0)) + Math_fround(16.0));
  $10_1 = $5_1 + 16 | 0;
  $4_1 = 0;
  while (1) {
   $11_1 = $4_1;
   $9_1 = HEAP32[($4_1 << 2) + $10_1 >> 2];
   if (($22($0_1, $9_1 + $2_1 | 0, $3_1) & 255) == 21) {
    $12_1 = $9_1 << 1;
    $4_1 = $2_1;
    while (1) {
     $7_1 = $4_1 + $9_1 | 0;
     $28($0_1, $7_1, $3_1, 0);
     $13($0_1, 5, Math_fround(Math_fround(Math_fround($7_1 | 0) * Math_fround(32.0)) + Math_fround(16.0)), $6_1, 10, 8);
     $8_1 = $8_1 + 1 | 0;
     $13_1 = $4_1 + $12_1 | 0;
     $4_1 = $7_1;
     if (($22($0_1, $13_1, $3_1) & 255) == 21) {
      continue
     }
     break;
    };
   }
   $4_1 = 1;
   if (!($11_1 & 1)) {
    continue
   }
   break;
  };
  if (($8_1 | 0) > 0) {
   $6_1 = HEAPF32[$0_1 + 592 >> 2];
   $6_1 = $6_1 != $6_1 ? Math_fround(5.0) : $6_1;
   HEAPF32[$0_1 + 592 >> 2] = $6_1 > Math_fround(5.0) ? $6_1 : Math_fround(5.0);
   HEAP32[$5_1 + 64 >> 2] = 5;
   HEAP32[$5_1 + 60 >> 2] = 1050914;
   HEAP32[$5_1 + 56 >> 2] = 1;
   HEAP32[$5_1 + 24 >> 2] = 7;
   HEAP32[$5_1 + 20 >> 2] = 1051692;
   HEAP32[$5_1 + 16 >> 2] = 0;
   HEAP32[$5_1 + 8 >> 2] = 0;
   HEAP32[$5_1 + 12 >> 2] = 2;
   $7($1_1, $5_1 + 8 | 0);
  }
  global$0 = $5_1 + 96 | 0;
 }
 
 function $24($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = Math_fround(0), $6_1 = 0, $7_1 = Math_fround(0), $8_1 = Math_fround(0), $9_1 = Math_fround(0), $10_1 = Math_fround(0), $11_1 = 0, $12_1 = 0;
  $3_1 = global$0 - 96 | 0;
  global$0 = $3_1;
  $4_1 = HEAP32[$0_1 + 612 >> 2];
  HEAP32[$0_1 + 612 >> 2] = $4_1 + 1;
  $6_1 = HEAPU8[$0_1 + 509 | 0];
  $7_1 = HEAPF32[$0_1 + 408 >> 2];
  $8_1 = HEAPF32[$0_1 + 400 >> 2];
  $9_1 = HEAPF32[$0_1 + 404 >> 2];
  $10_1 = HEAPF32[$0_1 + 396 >> 2];
  $11_1 = HEAPU8[$2_1 + 3 | 0];
  $12_1 = HEAPU8[$2_1 + 2 | 0];
  $5_1 = HEAPF32[$0_1 + 420 >> 2];
  $2_1 = HEAP32[$0_1 + 308 >> 2];
  if (($2_1 | 0) == HEAP32[$0_1 + 300 >> 2]) {
   $20($0_1 + 300 | 0)
  }
  HEAP32[$0_1 + 476 >> 2] = 10;
  HEAP32[$0_1 + 308 >> 2] = $2_1 + 1;
  $0_1 = HEAP32[$0_1 + 304 >> 2] + Math_imul($2_1, 36) | 0;
  HEAP8[$0_1 + 33 | 0] = 0;
  HEAP8[$0_1 + 34 | 0] = 1;
  HEAP8[$0_1 + 32 | 0] = $6_1;
  HEAP32[$0_1 + 28 >> 2] = 1086324736;
  HEAP32[$0_1 + 20 >> 2] = 70;
  HEAP32[$0_1 + 24 >> 2] = 70;
  HEAPF32[$0_1 + 8 >> 2] = $8_1 + Math_fround($7_1 * Math_fround(.41999998688697815));
  HEAP32[$0_1 >> 2] = $4_1;
  $2_1 = $11_1 & 1;
  $4_1 = $12_1 & 1;
  HEAPF32[$0_1 + 16 >> 2] = $4_1 ? Math_fround(-7.800000190734863) : $2_1 ? Math_fround(4.599999904632568) : Math_fround(-2.200000047683716);
  HEAPF32[$0_1 + 4 >> 2] = Math_fround($5_1 * Math_fround(10.0)) + Math_fround($10_1 + Math_fround($9_1 * Math_fround(.5)));
  HEAPF32[$0_1 + 12 >> 2] = $5_1 * ($4_1 ? Math_fround(4.5) : $2_1 ? Math_fround(5.199999809265137) : Math_fround(8.399999618530273));
  HEAP32[$3_1 + 64 >> 2] = 4;
  HEAP32[$3_1 + 60 >> 2] = 1051560;
  HEAP32[$3_1 + 56 >> 2] = 1;
  HEAP32[$3_1 + 24 >> 2] = 5;
  HEAP32[$3_1 + 20 >> 2] = 1051625;
  HEAP32[$3_1 + 16 >> 2] = 0;
  HEAP32[$3_1 + 8 >> 2] = 0;
  HEAP32[$3_1 + 12 >> 2] = 2;
  $7($1_1, $3_1 + 8 | 0);
  global$0 = $3_1 + 96 | 0;
 }
 
 function $25($0_1, $1_1, $2_1, $3_1, $4_1, $5_1) {
  var $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0;
  $6_1 = global$0 - 16 | 0;
  global$0 = $6_1;
  block : {
   $7_1 = HEAP32[$0_1 + 392 >> 2];
   if ($7_1 >>> 0 <= 11) {
    $8($6_1 + 4 | 0, $4_1, 0, 1, 1);
    $8_1 = HEAP32[$6_1 + 8 >> 2];
    if (HEAP32[$6_1 + 4 >> 2] == 1) {
     break block
    }
    $9_1 = $0_1 + 384 | 0;
    $10_1 = HEAP32[$6_1 + 12 >> 2];
    $11_1 = !$4_1;
    block1 : {
     if ($11_1) {
      break block1
     }
     if ($11_1) {
      break block1
     }
     $159($10_1, $3_1, $4_1);
    }
    if (HEAP32[$9_1 >> 2] == ($7_1 | 0)) {
     $38($9_1)
    }
    HEAP32[$0_1 + 392 >> 2] = $7_1 + 1;
    $0_1 = HEAP32[$0_1 + 388 >> 2] + Math_imul($7_1, 24) | 0;
    HEAP8[$0_1 + 20 | 0] = $5_1;
    HEAPF32[$0_1 + 16 >> 2] = $2_1;
    HEAPF32[$0_1 + 12 >> 2] = $1_1;
    HEAP32[$0_1 + 8 >> 2] = $4_1;
    HEAP32[$0_1 + 4 >> 2] = $10_1;
    HEAP32[$0_1 >> 2] = $8_1;
   }
   global$0 = $6_1 + 16 | 0;
   return;
  }
  $117($8_1, HEAP32[$6_1 + 12 >> 2]);
  wasm2js_trap();
 }
 
 function $26($0_1, $1_1) {
  var $2_1 = 0;
  $2_1 = 2147483647;
  block2 : {
   switch (($0_1 & 255) - 1 | 0) {
   case 0:
   case 3:
   case 18:
   case 21:
   case 22:
    return $1_1 ? 1 : 2;
   case 20:
    return 1;
   case 19:
    return 2;
   case 4:
    return $1_1 ? 2 : 3;
   case 5:
    return $1_1 ? 2 : 4;
   case 1:
   case 23:
    $2_1 = $1_1 ? 3 : 2147483647;
    break;
   default:
    break block2;
   };
  }
  return $2_1;
 }
 
 function $27($0_1) {
  var $1_1 = 0;
  $1_1 = 10;
  block1 : {
   block8 : {
    block7 : {
     block6 : {
      block4 : {
       block3 : {
        block2 : {
         block : {
          block5 : {
           $0_1 = $0_1 & 255;
           switch ($0_1 - 1 | 0) {
           case 0:
            break block;
           case 1:
           case 2:
            break block1;
           case 3:
            break block2;
           case 4:
            break block3;
           case 5:
            break block4;
           default:
            break block5;
           };
          }
          switch ($0_1 - 19 | 0) {
          case 3:
           break block2;
          case 0:
           break block6;
          case 1:
           break block7;
          case 4:
           break block8;
          default:
           break block1;
          };
         }
         return 9;
        }
        return 6;
       }
       return 2;
      }
      return 11;
     }
     return 8;
    }
    return 12;
   }
   $1_1 = 16;
  }
  return $1_1;
 }
 
 function $28($0_1, $1_1, $2_1, $3_1) {
  var $4_1 = 0, $5_1 = 0;
  block1 : {
   block : {
    if (($1_1 | 0) <= 0) {
     break block
    }
    if (($2_1 | 0) < 0) {
     break block
    }
    $4_1 = HEAP32[$0_1 + 524 >> 2];
    if (($4_1 - 1 | 0) <= ($1_1 | 0)) {
     break block
    }
    if ((HEAP32[$0_1 + 528 >> 2] - 1 | 0) <= ($2_1 | 0)) {
     break block
    }
    $5_1 = HEAP32[$0_1 + 104 >> 2];
    $4_1 = Math_imul($2_1, $4_1) + $1_1 | 0;
    if ($5_1 >>> 0 <= $4_1 >>> 0) {
     break block1
    }
    $4_1 = $4_1 + HEAP32[$0_1 + 100 >> 2] | 0;
    if (HEAPU8[$4_1 | 0] == ($3_1 & 255)) {
     break block
    }
    HEAP8[$4_1 | 0] = $3_1;
    $4_1 = HEAP32[$0_1 + 332 >> 2];
    if (($4_1 | 0) == HEAP32[$0_1 + 324 >> 2]) {
     $17($0_1 + 324 | 0)
    }
    HEAP32[$0_1 + 332 >> 2] = $4_1 + 1;
    $0_1 = HEAP32[$0_1 + 328 >> 2] + Math_imul($4_1, 12) | 0;
    HEAP8[$0_1 + 8 | 0] = $3_1;
    HEAP32[$0_1 + 4 >> 2] = $2_1;
    HEAP32[$0_1 >> 2] = $1_1;
   }
   return;
  }
  $135($4_1, $5_1, 1051360);
  wasm2js_trap();
 }
 
 function $29($0_1, $1_1, $2_1, $3_1) {
  var $4_1 = 0, $5_1 = 0;
  block1 : {
   block : {
    if (($1_1 | $2_1) < 0) {
     break block
    }
    $4_1 = HEAP32[$0_1 + 524 >> 2];
    if (($4_1 | 0) <= ($1_1 | 0)) {
     break block
    }
    if (HEAP32[$0_1 + 528 >> 2] <= ($2_1 | 0)) {
     break block
    }
    $5_1 = HEAP32[$0_1 + 116 >> 2];
    $4_1 = Math_imul($2_1, $4_1) + $1_1 | 0;
    if ($5_1 >>> 0 <= $4_1 >>> 0) {
     break block1
    }
    $4_1 = $4_1 + HEAP32[$0_1 + 112 >> 2] | 0;
    if (HEAPU8[$4_1 | 0] == ($3_1 & 255)) {
     break block
    }
    HEAP8[$4_1 | 0] = $3_1;
    $4_1 = HEAP32[$0_1 + 344 >> 2];
    if (($4_1 | 0) == HEAP32[$0_1 + 336 >> 2]) {
     $17($0_1 + 336 | 0)
    }
    HEAP32[$0_1 + 344 >> 2] = $4_1 + 1;
    $0_1 = HEAP32[$0_1 + 340 >> 2] + Math_imul($4_1, 12) | 0;
    HEAP8[$0_1 + 8 | 0] = $3_1;
    HEAP32[$0_1 + 4 >> 2] = $2_1;
    HEAP32[$0_1 >> 2] = $1_1;
   }
   return;
  }
  $135($4_1, $5_1, 1051376);
  wasm2js_trap();
 }
 
 function $30($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0;
  block1 : {
   block : {
    if (($1_1 | $2_1) < 0) {
     break block
    }
    $3_1 = HEAP32[$0_1 + 524 >> 2];
    if (($3_1 | 0) <= ($1_1 | 0)) {
     break block
    }
    if (HEAP32[$0_1 + 528 >> 2] <= ($2_1 | 0)) {
     break block
    }
    $1_1 = Math_imul($2_1, $3_1) + $1_1 | 0;
    $2_1 = HEAP32[$0_1 + 116 >> 2];
    if ($1_1 >>> 0 >= $2_1 >>> 0) {
     break block1
    }
    $4_1 = HEAPU8[$1_1 + HEAP32[$0_1 + 112 >> 2] | 0];
   }
   return $4_1;
  }
  $135($1_1, $2_1, 1051344);
  wasm2js_trap();
 }
 
 function $31($0_1, $1_1, $2_1, $3_1) {
  var $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0;
  $5_1 = -1;
  while (1) {
   $7_1 = $2_1 + $5_1 | 0;
   $4_1 = -1;
   while (1) {
    $6_1 = $1_1 + $4_1 | 0;
    $8_1 = $22($0_1, $6_1, $7_1) & 255;
    if (!(1 << $8_1 & 140856201 ? $8_1 >>> 0 <= 27 : 0)) {
     $29($0_1, $6_1, $7_1, $3_1)
    }
    $6_1 = ($4_1 | 0) == 1;
    if (!$6_1) {
     $4_1 = $6_1 ? 1 : $4_1 + 1 | 0;
     if (($4_1 | 0) <= 1) {
      continue
     }
    }
    break;
   };
   $4_1 = ($5_1 | 0) == 1;
   if (!$4_1) {
    $5_1 = $4_1 ? 1 : $5_1 + 1 | 0;
    if (($5_1 | 0) <= 1) {
     continue
    }
   }
   break;
  };
 }
 
 function $32($0_1) {
  var $1_1 = 0;
  $1_1 = global$0 - 16 | 0;
  global$0 = $1_1;
  $11($1_1 + 8 | 0, $0_1, HEAP32[$0_1 >> 2], 1, 4, 4);
  $0_1 = HEAP32[$1_1 + 8 >> 2];
  if (($0_1 | 0) != -1) {
   $117($0_1, HEAP32[$1_1 + 12 >> 2]);
   wasm2js_trap();
  }
  global$0 = $1_1 + 16 | 0;
 }
 
 function $33($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = Math_fround(0), $7_1 = 0;
  $2_1 = global$0 - 128 | 0;
  global$0 = $2_1;
  $4_1 = HEAP32[$0_1 + 188 >> 2];
  if ($4_1) {
   $3_1 = HEAP32[$0_1 + 184 >> 2] + 20 | 0;
   while (1) {
    $5_1 = HEAPU8[$3_1 | 0] + $5_1 | 0;
    $3_1 = $3_1 + 24 | 0;
    $4_1 = $4_1 - 1 | 0;
    if ($4_1) {
     continue
    }
    break;
   };
  }
  $4_1 = HEAP32[$0_1 + 212 >> 2];
  if ($4_1) {
   $3_1 = HEAP32[$0_1 + 208 >> 2] + 13 | 0;
   while (1) {
    $7_1 = HEAPU8[$3_1 | 0] + $7_1 | 0;
    $3_1 = $3_1 + 16 | 0;
    $4_1 = $4_1 - 1 | 0;
    if ($4_1) {
     continue
    }
    break;
   };
  }
  $3_1 = $5_1 + $7_1 | 0;
  HEAP32[$2_1 + 8 >> 2] = $3_1;
  $4_1 = HEAP32[$0_1 + 544 >> 2];
  block : {
   if (($3_1 | 0) < ($4_1 | 0)) {
    HEAP32[$2_1 + 20 >> 2] = $4_1 - $3_1;
    HEAP32[$2_1 + 60 >> 2] = 2;
    HEAP32[$2_1 + 52 >> 2] = 2;
    HEAP32[$2_1 + 48 >> 2] = $0_1 + 544;
    HEAP32[$2_1 + 44 >> 2] = 2;
    HEAP32[$2_1 + 56 >> 2] = $2_1 + 20;
    HEAP32[$2_1 + 40 >> 2] = $2_1 + 8;
    $1_1 = $2_1 + 28 | 0;
    $121($1_1, 1048740, $2_1 + 40 | 0);
    $16($0_1, HEAP32[$2_1 + 32 >> 2], HEAP32[$2_1 + 36 >> 2], 220);
    $10($1_1, 1, 1);
    break block;
   }
   if (!(!(HEAP8[$0_1 + 70 | 0] & 1) & HEAPU8[$0_1 + 71 | 0] != 2)) {
    HEAP8[$0_1 + 659 | 0] = 1;
    $16($0_1, 1052454, 17, 300);
    $0_1 = HEAP32[$1_1 + 8 >> 2];
    if (($0_1 | 0) == HEAP32[$1_1 >> 2]) {
     $14($1_1)
    }
    HEAP32[$1_1 + 8 >> 2] = $0_1 + 1;
    $0_1 = HEAP32[$1_1 + 4 >> 2] + Math_imul($0_1, 40) | 0;
    HEAP32[$0_1 + 8 >> 2] = 10;
    HEAP32[$0_1 + 4 >> 2] = 1052471;
    HEAP32[$0_1 >> 2] = 0;
    break block;
   }
   $3_1 = 0;
   HEAP8[$0_1 + 65 | 0] = 0;
   HEAP8[$0_1 + 69 | 0] = 1;
   HEAP32[$0_1 + 48 >> 2] = 0;
   $5_1 = HEAP32[$0_1 + 60 >> 2];
   HEAP32[$0_1 + 16 >> 2] = HEAP32[$0_1 + 56 >> 2];
   HEAP32[$0_1 + 20 >> 2] = $5_1;
   $5_1 = HEAP32[$0_1 + 12 >> 2];
   $7_1 = HEAP32[$0_1 + 8 >> 2];
   HEAP32[$2_1 + 12 >> 2] = $7_1;
   HEAP32[$2_1 + 16 >> 2] = $5_1;
   if (HEAPU32[$0_1 + 200 >> 2] >= 2) {
    $3_1 = HEAP32[$0_1 + 196 >> 2];
    $4_1 = HEAP32[$3_1 + 28 >> 2];
    $3_1 = HEAP32[$3_1 + 24 >> 2];
   }
   HEAP32[$2_1 + 24 >> 2] = $3_1 ? $4_1 : 5;
   HEAP32[$2_1 + 20 >> 2] = $3_1 ? $3_1 : 1052481;
   HEAP32[$2_1 + 52 >> 2] = 1;
   HEAP32[$2_1 + 44 >> 2] = 1;
   HEAP32[$2_1 + 48 >> 2] = $2_1 + 20;
   HEAP32[$2_1 + 40 >> 2] = $2_1 + 12;
   $3_1 = $2_1 + 28 | 0;
   $121($3_1, 1048698, $2_1 + 40 | 0);
   $16($0_1, HEAP32[$2_1 + 32 >> 2], HEAP32[$2_1 + 36 >> 2], 420);
   $10($3_1, 1, 1);
   if (HEAPU32[$0_1 + 200 >> 2] >= 2) {
    HEAP8[HEAP32[$0_1 + 196 >> 2] + 44 | 0] = 1
   }
   $6_1 = HEAPF32[$0_1 + 592 >> 2];
   $6_1 = $6_1 != $6_1 ? Math_fround(8.0) : $6_1;
   HEAPF32[$0_1 + 592 >> 2] = $6_1 > Math_fround(8.0) ? $6_1 : Math_fround(8.0);
   HEAP32[$2_1 + 96 >> 2] = 7;
   HEAP32[$2_1 + 92 >> 2] = 1052486;
   HEAP32[$2_1 + 88 >> 2] = 1;
   HEAP32[$2_1 + 56 >> 2] = 9;
   HEAP32[$2_1 + 52 >> 2] = 1052032;
   HEAP32[$2_1 + 48 >> 2] = 0;
   HEAP32[$2_1 + 40 >> 2] = 0;
   HEAP32[$2_1 + 44 >> 2] = 2;
   $7($1_1, $2_1 + 40 | 0);
  }
  global$0 = $2_1 + 128 | 0;
 }
 
 function $34($0_1) {
  var $1_1 = 0;
  $1_1 = global$0 - 16 | 0;
  global$0 = $1_1;
  $11($1_1 + 8 | 0, $0_1, HEAP32[$0_1 >> 2], 1, 4, 8);
  $0_1 = HEAP32[$1_1 + 8 >> 2];
  if (($0_1 | 0) != -1) {
   $117($0_1, HEAP32[$1_1 + 12 >> 2]);
   wasm2js_trap();
  }
  global$0 = $1_1 + 16 | 0;
 }
 
 function $35($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = Math_fround(0), $6_1 = Math_fround(0), $7_1 = 0, $8_1 = Math_fround(0), $9_1 = 0;
  block8 : {
   block7 : {
    block6 : {
     block4 : {
      block2 : {
       $4_1 = HEAP32[$0_1 + 164 >> 2];
       if ($4_1 >>> 0 > $1_1 >>> 0) {
        $3_1 = HEAP32[$0_1 + 160 >> 2] + Math_imul($1_1, 72) | 0;
        block : {
         if (!HEAP32[$3_1 + 52 >> 2]) {
          $5_1 = HEAPF32[$3_1 + 36 >> 2];
          $2_1 = Math_fround($2_1 * $5_1);
          HEAPF32[$3_1 + 20 >> 2] = $2_1;
          break block;
         }
         $2_1 = Math_fround(HEAPF32[$3_1 + 20 >> 2] * Math_fround(.8999999761581421));
         HEAPF32[$3_1 + 20 >> 2] = $2_1;
         $5_1 = HEAPF32[$3_1 + 36 >> 2];
        }
        $6_1 = Math_fround(HEAPF32[$3_1 + 24 >> 2] + Math_fround(.44999998807907104));
        $6_1 = $6_1 != $6_1 ? Math_fround(8.0) : $6_1;
        HEAPF32[$3_1 + 24 >> 2] = $6_1 < Math_fround(8.0) ? $6_1 : Math_fround(8.0);
        $1_1 = $0_1;
        $1_1 = $0_1;
        $2_1 = Math_fround(HEAPF32[$3_1 + 4 >> 2] + $2_1);
        $5_1 = Math_fround(Math_floor(Math_fround(Math_fround($2_1 + ($5_1 > Math_fround(0.0) ? HEAPF32[$3_1 + 12 >> 2] : Math_fround(0.0))) * Math_fround(.03125))));
        if (Math_fround(Math_abs($5_1)) < Math_fround(2147483648.0)) {
         $0_1 = ~~$5_1
        } else {
         $0_1 = -2147483648
        }
        $5_1 = HEAPF32[$3_1 + 8 >> 2];
        $6_1 = HEAPF32[$3_1 + 16 >> 2];
        $8_1 = Math_fround(Math_floor(Math_fround(Math_fround($5_1 + Math_fround($6_1 * Math_fround(.5))) * Math_fround(.03125))));
        if (Math_fround(Math_abs($8_1)) < Math_fround(2147483648.0)) {
         $4_1 = ~~$8_1
        } else {
         $4_1 = -2147483648
        }
        $4_1 = $22($1_1, $0_1, $4_1) & 255;
        $9_1 = $4_1 >>> 0 > 27 | 129676414 >>> $4_1;
        block1 : {
         $5_1 = Math_fround(Math_floor(Math_fround(Math_fround(Math_fround($5_1 + $6_1) + Math_fround(2.0)) * Math_fround(.03125))));
         if (Math_fround(Math_abs($5_1)) < Math_fround(2147483648.0)) {
          $4_1 = ~~$5_1
         } else {
          $4_1 = -2147483648
         }
         $7_1 = $22($1_1, $0_1, $4_1) & 255;
         if ($7_1 >>> 0 > 27) {
          break block1
         }
         if (!(1 << $7_1 & 138759041)) {
          break block1
         }
         $7_1 = 0;
         block3 : {
          block5 : {
           $0_1 = $22($1_1, $0_1, $4_1) & 255;
           switch ($0_1 - 7 | 0) {
           case 0:
            break block2;
           case 1:
            break block3;
           case 2:
            break block4;
           default:
            break block5;
           };
          }
          if (($0_1 | 0) == 16) {
           break block4
          }
          if (($0_1 | 0) == 22) {
           break block4
          }
         }
         $7_1 = 1;
         break block4;
        }
        if (!($9_1 & 1)) {
         break block6
        }
        break block7;
       }
       $135($1_1, $4_1, 1051852);
       wasm2js_trap();
      }
      $7_1 = HEAPU8[$1_1 + 661 | 0] ^ 1;
     }
     if ((HEAPU8[$3_1 + 67 | 0] & $7_1 | $9_1) & 1) {
      break block7
     }
    }
    HEAPF32[$3_1 + 4 >> 2] = $2_1;
    break block8;
   }
   HEAPF32[$3_1 + 36 >> 2] = -HEAPF32[$3_1 + 36 >> 2];
   $2_1 = HEAPF32[$3_1 + 4 >> 2];
  }
  $5_1 = Math_fround(HEAPF32[$3_1 + 24 >> 2] + HEAPF32[$3_1 + 8 >> 2]);
  HEAPF32[$3_1 + 8 >> 2] = $5_1;
  $2_1 = Math_fround(Math_floor(Math_fround(Math_fround($2_1 + Math_fround(HEAPF32[$3_1 + 12 >> 2] * Math_fround(.5))) * Math_fround(.03125))));
  if (Math_fround(Math_abs($2_1)) < Math_fround(2147483648.0)) {
   $4_1 = ~~$2_1
  } else {
   $4_1 = -2147483648
  }
  $2_1 = Math_fround(Math_floor(Math_fround(Math_fround($5_1 + HEAPF32[$3_1 + 16 >> 2]) * Math_fround(.03125))));
  if (Math_fround(Math_abs($2_1)) < Math_fround(2147483648.0)) {
   $0_1 = ~~$2_1
  } else {
   $0_1 = -2147483648
  }
  $4_1 = $22($1_1, $4_1, $0_1);
  HEAP8[$3_1 + 67 | 0] = 0;
  $4_1 = $4_1 & 255;
  block10 : {
   block9 : {
    if ($4_1 >>> 0 > 27) {
     break block9
    }
    if (1 << $4_1 & 134498561) {
     break block10
    }
    if (($4_1 | 0) != 7) {
     break block9
    }
    if (HEAPU8[$1_1 + 661 | 0] != 1) {
     break block10
    }
   }
   HEAP8[$3_1 + 67 | 0] = 1;
   HEAP32[$3_1 + 24 >> 2] = 0;
   HEAPF32[$3_1 + 8 >> 2] = Math_fround(Math_fround($0_1 | 0) * Math_fround(32.0)) - HEAPF32[$3_1 + 16 >> 2];
  }
  if (HEAPF32[$3_1 + 8 >> 2] > Math_fround(Math_fround(HEAPU32[$1_1 + 528 >> 2]) * Math_fround(32.0))) {
   HEAP32[$3_1 + 60 >> 2] = 1800;
   HEAP8[$3_1 + 66 | 0] = 0;
  }
 }
 
 function $36($0_1) {
  var $1_1 = 0;
  $1_1 = global$0 - 16 | 0;
  global$0 = $1_1;
  $11($1_1 + 8 | 0, $0_1, HEAP32[$0_1 >> 2], 1, 4, 20);
  $0_1 = HEAP32[$1_1 + 8 >> 2];
  if (($0_1 | 0) != -1) {
   $117($0_1, HEAP32[$1_1 + 12 >> 2]);
   wasm2js_trap();
  }
  global$0 = $1_1 + 16 | 0;
 }
 
 function $37($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = Math_fround(0);
  $3_1 = global$0 - 32 | 0;
  global$0 = $3_1;
  block1 : {
   block : {
    if (HEAPU8[$1_1 + 71 | 0] == 2) {
     break block
    }
    if (HEAPU8[$1_1 + 69 | 0] != 1) {
     break block
    }
    if (HEAP8[$1_1 + 70 | 0] & 1) {
     break block
    }
    $1_1 = 1050932;
    $2_1 = 4;
    break block1;
   }
   block5 : {
    $5_1 = HEAP32[$1_1 + 524 >> 2] - 1 | 0;
    if (($5_1 | 0) >= 0) {
     $6_1 = Math_fround(Math_fround(HEAPF32[$1_1 + 400 >> 2] + Math_fround(HEAPF32[$1_1 + 408 >> 2] * Math_fround(.5))) * Math_fround(.03125));
     if (Math_fround(Math_abs($6_1)) < Math_fround(2147483648.0)) {
      $4_1 = ~~$6_1
     } else {
      $4_1 = -2147483648
     }
     block6 : {
      block3 : {
       switch (HEAPU8[$1_1 + 669 | 0] - 1 | 0) {
       default:
        $6_1 = Math_fround(Math_fround(HEAPF32[$1_1 + 396 >> 2] + Math_fround(HEAPF32[$1_1 + 404 >> 2] * Math_fround(.5))) * Math_fround(.03125));
        if (Math_fround(Math_abs($6_1)) < Math_fround(2147483648.0)) {
         $2_1 = ~~$6_1
        } else {
         $2_1 = -2147483648
        }
        $5_1 = ($2_1 | 0) >= 0 ? ($2_1 >>> 0 < $5_1 >>> 0 ? $2_1 : $5_1) : 0;
        $2_1 = HEAP32[$1_1 + 152 >> 2];
        if ($5_1 >>> 0 >= $2_1 >>> 0) {
         break block5
        }
        $2_1 = 5;
        if ((HEAP16[HEAP32[$1_1 + 148 >> 2] + ($5_1 << 1) >> 1] + 5 | 0) >= ($4_1 | 0)) {
         break block6
        }
        $1_1 = 1054908;
        break block1;
       case 0:
        $1_1 = ($4_1 | 0) < 32 ? 1054913 : 1051422;
        $2_1 = 3;
        break block1;
       case 1:
        break block3;
       };
      }
      $1_1 = HEAP32[$1_1 + 540 >> 2];
      $4_1 = ($1_1 | 0) >= 0 & ($1_1 + 1 | 0) < ($4_1 | 0);
      $1_1 = $4_1 ? 1054916 : 1051425;
      $2_1 = $4_1 ? 5 : 6;
      break block1;
     }
     $4_1 = HEAPU8[$1_1 + 661 | 0];
     $1_1 = $4_1 ? 1054897 : 1054888;
     $2_1 = $4_1 ? 11 : 9;
     break block1;
    }
    HEAP32[$3_1 + 8 >> 2] = 0;
    HEAP32[$3_1 + 12 >> 2] = $5_1;
    HEAP32[$3_1 + 24 >> 2] = $3_1 + 12;
    HEAP32[$3_1 + 28 >> 2] = 5;
    HEAP32[$3_1 + 16 >> 2] = $3_1 + 8;
    HEAP32[$3_1 + 20 >> 2] = 5;
    $132(1048881, $3_1 + 16 | 0, 1054856);
    wasm2js_trap();
   }
   $135($5_1, $2_1, 1054872);
   wasm2js_trap();
  }
  HEAP32[$0_1 + 4 >> 2] = $2_1;
  HEAP32[$0_1 >> 2] = $1_1;
  global$0 = $3_1 + 32 | 0;
 }
 
 function $38($0_1) {
  var $1_1 = 0;
  $1_1 = global$0 - 16 | 0;
  global$0 = $1_1;
  $11($1_1 + 8 | 0, $0_1, HEAP32[$0_1 >> 2], 1, 4, 24);
  $0_1 = HEAP32[$1_1 + 8 >> 2];
  if (($0_1 | 0) != -1) {
   $117($0_1, HEAP32[$1_1 + 12 >> 2]);
   wasm2js_trap();
  }
  global$0 = $1_1 + 16 | 0;
 }
 
 function $39($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0;
  $2_1 = global$0 - 16 | 0;
  global$0 = $2_1;
  $8($2_1 + 4 | 0, $1_1, 0, 1, 1);
  $1_1 = HEAP32[$2_1 + 8 >> 2];
  if (HEAP32[$2_1 + 4 >> 2] == 1) {
   $117($1_1, HEAP32[$2_1 + 12 >> 2]);
   wasm2js_trap();
  }
  $3_1 = HEAP32[$2_1 + 12 >> 2];
  HEAP32[$0_1 + 8 >> 2] = 0;
  HEAP32[$0_1 + 4 >> 2] = $3_1;
  HEAP32[$0_1 >> 2] = $1_1;
  global$0 = $2_1 + 16 | 0;
 }
 
 function $40($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0;
  block : {
   if (((wasm2js_scratch_store_f32($1_1), wasm2js_scratch_load_i32(2)) & 2147483647) >>> 0 >= 2139095040) {
    $2_1 = HEAP32[$0_1 + 8 >> 2];
    if (($2_1 | 0) == HEAP32[$0_1 >> 2]) {
     $2($0_1, $2_1, 1, 1, 1)
    }
    HEAP32[$0_1 + 8 >> 2] = $2_1 + 1;
    HEAP8[$2_1 + HEAP32[$0_1 + 4 >> 2] | 0] = 48;
    break block;
   }
   $1_1 = $153(Math_fround($1_1 * Math_fround(10.0)));
   if (Math_fround(Math_abs($1_1)) < Math_fround(9223372036854775808.0)) {
    $3_1 = ~~$1_1 >>> 0;
    if (Math_fround(Math_abs($1_1)) >= Math_fround(1.0)) {
     if ($1_1 > Math_fround(0.0)) {
      $1_1 = Math_fround(Math_min(Math_fround(Math_floor(Math_fround($1_1 * Math_fround(2.3283064365386963e-10)))), Math_fround(4294967296.0)))
     } else {
      $1_1 = Math_fround(Math_ceil(Math_fround(Math_fround($1_1 - Math_fround(~~$1_1 >>> 0 >>> 0)) * Math_fround(2.3283064365386963e-10))))
     }
     $4_1 = ~~$1_1 >>> 0;
    } else {
     $4_1 = 0
    }
   } else {
    $4_1 = -2147483648
   }
   if (($4_1 | 0) < 0) {
    $2_1 = HEAP32[$0_1 + 8 >> 2];
    if (($2_1 | 0) == HEAP32[$0_1 >> 2]) {
     $2($0_1, $2_1, 1, 1, 1)
    }
    HEAP32[$0_1 + 8 >> 2] = $2_1 + 1;
    HEAP8[$2_1 + HEAP32[$0_1 + 4 >> 2] | 0] = 45;
   }
   $2_1 = $3_1;
   $3_1 = $4_1 >> 31;
   $5_1 = $2_1 ^ $3_1;
   $2_1 = $5_1 - $3_1 | 0;
   $4_1 = ($3_1 ^ $4_1) - (($3_1 >>> 0 > $5_1 >>> 0) + $3_1 | 0) | 0;
   $3_1 = _ZN17compiler_builtins3int4udiv10divmod_u6417h6026910b5ed08e40E($2_1, $4_1, 10);
   $5_1 = i64toi32_i32$HIGH_BITS;
   $41($0_1, $3_1, $5_1);
   $3_1 = __wasm_i64_mul($3_1, $5_1, 10, 0);
   $6_1 = $2_1 - $3_1 | 0;
   if (!($6_1 | $4_1 - (i64toi32_i32$HIGH_BITS + ($2_1 >>> 0 < $3_1 >>> 0) | 0))) {
    break block
   }
   $4_1 = HEAP32[$0_1 >> 2];
   $2_1 = HEAP32[$0_1 + 8 >> 2];
   if (($4_1 | 0) == ($2_1 | 0)) {
    $2($0_1, $2_1, 1, 1, 1);
    $4_1 = HEAP32[$0_1 >> 2];
   }
   $3_1 = $2_1 + 1 | 0;
   HEAP32[$0_1 + 8 >> 2] = $3_1;
   $5_1 = HEAP32[$0_1 + 4 >> 2];
   HEAP8[$2_1 + $5_1 | 0] = 46;
   if (($3_1 | 0) == ($4_1 | 0)) {
    $2($0_1, $4_1, 1, 1, 1);
    $5_1 = HEAP32[$0_1 + 4 >> 2];
   }
   HEAP32[$0_1 + 8 >> 2] = $2_1 + 2;
   HEAP8[$3_1 + $5_1 | 0] = $6_1 | 48;
  }
 }
 
 function $41($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, wasm2js_i32$0 = 0, wasm2js_i32$1 = 0;
  $5_1 = global$0 - 32 | 0;
  global$0 = $5_1;
  block : {
   if (!($1_1 | $2_1)) {
    $1_1 = HEAP32[$0_1 + 8 >> 2];
    if (($1_1 | 0) == HEAP32[$0_1 >> 2]) {
     $2($0_1, $1_1, 1, 1, 1)
    }
    HEAP32[$0_1 + 8 >> 2] = $1_1 + 1;
    HEAP8[$1_1 + HEAP32[$0_1 + 4 >> 2] | 0] = 48;
    break block;
   }
   if (($2_1 | 0) < 0) {
    $4_1 = HEAP32[$0_1 + 8 >> 2];
    if (($4_1 | 0) == HEAP32[$0_1 >> 2]) {
     $2($0_1, $4_1, 1, 1, 1)
    }
    HEAP32[$0_1 + 8 >> 2] = $4_1 + 1;
    HEAP8[$4_1 + HEAP32[$0_1 + 4 >> 2] | 0] = 45;
    $2_1 = 0 - ((($1_1 | 0) != 0) + $2_1 | 0) | 0;
    $1_1 = 0 - $1_1 | 0;
   }
   HEAP32[$5_1 + 24 >> 2] = 0;
   HEAP32[$5_1 + 16 >> 2] = 0;
   HEAP32[$5_1 + 20 >> 2] = 0;
   HEAP32[$5_1 + 8 >> 2] = 0;
   HEAP32[$5_1 + 12 >> 2] = 0;
   $3_1 = 19;
   block1 : {
    while (1) {
     if ($3_1 >>> 0 >= 20) {
      break block1
     }
     $4_1 = _ZN17compiler_builtins3int4udiv10divmod_u6417h6026910b5ed08e40E($1_1, $2_1, 10);
     $6_1 = i64toi32_i32$HIGH_BITS;
     (wasm2js_i32$0 = ($5_1 + 8 | 0) + $3_1 | 0, wasm2js_i32$1 = $1_1 - __wasm_i64_mul($4_1, $6_1, 10, 0) | 48), HEAP8[wasm2js_i32$0 | 0] = wasm2js_i32$1;
     $3_1 = $3_1 - 1 | 0;
     $7_1 = !$2_1 & $1_1 >>> 0 < 10;
     $1_1 = $4_1;
     $2_1 = $6_1;
     if (!$7_1) {
      continue
     }
     break;
    };
    $2_1 = $3_1 - 19 | 0;
    $7_1 = $5_1 + 28 | 0;
    $3_1 = HEAP32[$0_1 + 8 >> 2];
    while (1) {
     $1_1 = HEAP8[$2_1 + $7_1 | 0];
     $8_1 = ($1_1 | 0) >= 0;
     $4_1 = $8_1 ? 1 : 2;
     if ($4_1 >>> 0 > HEAP32[$0_1 >> 2] - $3_1 >>> 0) {
      $2($0_1, $3_1, $4_1, 1, 1)
     }
     $6_1 = HEAP32[$0_1 + 4 >> 2] + $3_1 | 0;
     if (!$8_1) {
      HEAP8[$6_1 + 1 | 0] = $1_1 & 191;
      $1_1 = ($1_1 & 192) >>> 6 | -64;
     }
     HEAP8[$6_1 | 0] = $1_1;
     $3_1 = $3_1 + $4_1 | 0;
     HEAP32[$0_1 + 8 >> 2] = $3_1;
     $2_1 = $2_1 + 1 | 0;
     if ($2_1) {
      continue
     }
     break;
    };
    break block;
   }
   $135(-1, 20, 1051392);
   wasm2js_trap();
  }
  global$0 = $5_1 + 32 | 0;
 }
 
 function $42($0_1, $1_1, $2_1, $3_1) {
  $1($0_1, $1_1, $2_1);
  $1_1 = $3_1 ? 4 : 5;
  $2_1 = HEAP32[$0_1 + 8 >> 2];
  if ($1_1 >>> 0 > HEAP32[$0_1 >> 2] - $2_1 >>> 0) {
   $2($0_1, $2_1, $1_1, 1, 1);
   $2_1 = HEAP32[$0_1 + 8 >> 2];
  }
  if ($1_1) {
   $159(HEAP32[$0_1 + 4 >> 2] + $2_1 | 0, $3_1 ? 1051413 : 1051408, $1_1)
  }
  HEAP32[$0_1 + 8 >> 2] = $1_1 + $2_1;
  $1_1 = HEAP32[$0_1 + 8 >> 2];
  if (($1_1 | 0) == HEAP32[$0_1 >> 2]) {
   $2($0_1, $1_1, 1, 1, 1)
  }
  HEAP32[$0_1 + 8 >> 2] = $1_1 + 1;
  HEAP8[$1_1 + HEAP32[$0_1 + 4 >> 2] | 0] = 44;
 }
 
 function $43($0_1, $1_1, $2_1, $3_1) {
  $1($0_1, $1_1, $2_1);
  $40($0_1, $3_1);
  $1_1 = HEAP32[$0_1 + 8 >> 2];
  if (($1_1 | 0) == HEAP32[$0_1 >> 2]) {
   $2($0_1, $1_1, 1, 1, 1)
  }
  HEAP32[$0_1 + 8 >> 2] = $1_1 + 1;
  HEAP8[$1_1 + HEAP32[$0_1 + 4 >> 2] | 0] = 44;
 }
 
 function $44($0_1, $1_1, $2_1, $3_1, $4_1) {
  $1($0_1, $1_1, $2_1);
  $45($0_1, $3_1, $4_1);
  $1_1 = HEAP32[$0_1 + 8 >> 2];
  if (($1_1 | 0) == HEAP32[$0_1 >> 2]) {
   $2($0_1, $1_1, 1, 1, 1)
  }
  HEAP32[$0_1 + 8 >> 2] = $1_1 + 1;
  HEAP8[$1_1 + HEAP32[$0_1 + 4 >> 2] | 0] = 44;
 }
 
 function $45($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0;
  $5_1 = HEAP32[$0_1 + 8 >> 2];
  if (($5_1 | 0) == HEAP32[$0_1 >> 2]) {
   $2($0_1, $5_1, 1, 1, 1)
  }
  $3_1 = $5_1 + 1 | 0;
  HEAP32[$0_1 + 8 >> 2] = $3_1;
  $6_1 = HEAP32[$0_1 + 4 >> 2];
  HEAP8[$5_1 + $6_1 | 0] = 34;
  if ($2_1) {
   $10_1 = $1_1 + $2_1 | 0;
   while (1) {
    $2_1 = HEAP8[$1_1 | 0];
    block : {
     if (($2_1 | 0) >= 0) {
      $2_1 = $2_1 & 255;
      $1_1 = $1_1 + 1 | 0;
      break block;
     }
     $4_1 = HEAPU8[$1_1 + 1 | 0] & 63;
     $5_1 = $2_1 & 31;
     if ($2_1 >>> 0 <= 4294967263) {
      $2_1 = $4_1 | $5_1 << 6;
      $1_1 = $1_1 + 2 | 0;
      break block;
     }
     $4_1 = HEAPU8[$1_1 + 2 | 0] & 63 | $4_1 << 6;
     if ($2_1 >>> 0 < 4294967280) {
      $2_1 = $4_1 | $5_1 << 12;
      $1_1 = $1_1 + 3 | 0;
      break block;
     }
     $2_1 = $5_1 << 18 & 1835008 | (HEAPU8[$1_1 + 3 | 0] & 63 | $4_1 << 6);
     $1_1 = $1_1 + 4 | 0;
    }
    block6 : {
     block8 : {
      block7 : {
       block2 : {
        block4 : {
         block3 : {
          block5 : {
           if (($2_1 | 0) != 10) {
            block1 : {
             if (($2_1 | 0) != 34) {
              if (($2_1 | 0) == 92) {
               break block1
              }
              if ($2_1 >>> 0 < 32) {
               break block2
              }
              $7_1 = $2_1 >>> 0 < 128;
              if (!$7_1) {
               break block3
              }
              $5_1 = 1;
              break block4;
             }
             if (HEAP32[$0_1 >> 2] - $3_1 >>> 0 <= 1) {
              $2($0_1, $3_1, 2, 1, 1);
              $3_1 = HEAP32[$0_1 + 8 >> 2];
             }
             $6_1 = HEAP32[$0_1 + 4 >> 2];
             $2_1 = $6_1 + $3_1 | 0;
             HEAP8[$2_1 | 0] = 92;
             HEAP8[$2_1 + 1 | 0] = 34;
             break block5;
            }
            if (HEAP32[$0_1 >> 2] - $3_1 >>> 0 <= 1) {
             $2($0_1, $3_1, 2, 1, 1);
             $6_1 = HEAP32[$0_1 + 4 >> 2];
             $3_1 = HEAP32[$0_1 + 8 >> 2];
            }
            $2_1 = $3_1 + $6_1 | 0;
            HEAP8[$2_1 | 0] = 92;
            HEAP8[$2_1 + 1 | 0] = 92;
            break block5;
           }
           if (HEAP32[$0_1 >> 2] - $3_1 >>> 0 <= 1) {
            $2($0_1, $3_1, 2, 1, 1);
            $3_1 = HEAP32[$0_1 + 8 >> 2];
           }
           $6_1 = HEAP32[$0_1 + 4 >> 2];
           $2_1 = $6_1 + $3_1 | 0;
           HEAP8[$2_1 | 0] = 92;
           HEAP8[$2_1 + 1 | 0] = 110;
          }
          $3_1 = $3_1 + 2 | 0;
          break block6;
         }
         $5_1 = 2;
         if ($2_1 >>> 0 < 2048) {
          break block4
         }
         $5_1 = $2_1 >>> 0 < 65536 ? 3 : 4;
        }
        if ($5_1 >>> 0 > HEAP32[$0_1 >> 2] - $3_1 >>> 0) {
         $2($0_1, $3_1, $5_1, 1, 1)
        }
        $6_1 = HEAP32[$0_1 + 4 >> 2];
        $4_1 = $6_1 + $3_1 | 0;
        if ($7_1) {
         break block7
        }
        $7_1 = $2_1 & 63 | -128;
        $8_1 = $2_1 >>> 6 | 0;
        if ($2_1 >>> 0 < 2048) {
         HEAP8[$4_1 + 1 | 0] = $7_1;
         HEAP8[$4_1 | 0] = $8_1 | 192;
         break block8;
        }
        $9_1 = $2_1 >>> 12 | 0;
        $8_1 = $8_1 & 63 | -128;
        if ($2_1 >>> 0 <= 65535) {
         HEAP8[$4_1 + 2 | 0] = $7_1;
         HEAP8[$4_1 + 1 | 0] = $8_1;
         HEAP8[$4_1 | 0] = $9_1 | 224;
         break block8;
        }
        HEAP8[$4_1 + 3 | 0] = $7_1;
        HEAP8[$4_1 + 2 | 0] = $8_1;
        HEAP8[$4_1 + 1 | 0] = $9_1 & 63 | -128;
        HEAP8[$4_1 | 0] = $2_1 >>> 18 | -16;
        break block8;
       }
       if (HEAP32[$0_1 >> 2] == ($3_1 | 0)) {
        $2($0_1, $3_1, 1, 1, 1)
       }
       $6_1 = HEAP32[$0_1 + 4 >> 2];
       HEAP8[$6_1 + $3_1 | 0] = 32;
       $3_1 = $3_1 + 1 | 0;
       break block6;
      }
      HEAP8[$4_1 | 0] = $2_1;
     }
     $3_1 = $3_1 + $5_1 | 0;
    }
    HEAP32[$0_1 + 8 >> 2] = $3_1;
    if (($1_1 | 0) != ($10_1 | 0)) {
     continue
    }
    break;
   };
  }
  if (HEAP32[$0_1 >> 2] == ($3_1 | 0)) {
   $2($0_1, $3_1, 1, 1, 1)
  }
  HEAP32[$0_1 + 8 >> 2] = $3_1 + 1;
  HEAP8[HEAP32[$0_1 + 4 >> 2] + $3_1 | 0] = 34;
 }
 
 function $46($0_1, $1_1, $2_1, $3_1, $4_1) {
  $1($0_1, $1_1, $2_1);
  $41($0_1, $3_1, $4_1);
  $1_1 = HEAP32[$0_1 + 8 >> 2];
  if (($1_1 | 0) == HEAP32[$0_1 >> 2]) {
   $2($0_1, $1_1, 1, 1, 1)
  }
  HEAP32[$0_1 + 8 >> 2] = $1_1 + 1;
  HEAP8[$1_1 + HEAP32[$0_1 + 4 >> 2] | 0] = 44;
 }
 
 function $47($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0;
  $2_1 = HEAP32[$0_1 + 4 >> 2];
  $3_1 = HEAP32[$0_1 + 8 >> 2];
  block : {
   if (!$3_1) {
    $3_1 = 0;
    break block;
   }
   if (HEAPU8[($2_1 + $3_1 | 0) - 1 | 0] != 44) {
    break block
   }
   $3_1 = $3_1 - 1 | 0;
   HEAP32[$0_1 + 8 >> 2] = $3_1;
  }
  $4_1 = 1;
  block1 : {
   if ($1_1 >>> 0 < 128) {
    break block1
   }
   $4_1 = 2;
   if ($1_1 >>> 0 < 2048) {
    break block1
   }
   $4_1 = $1_1 >>> 0 < 65536 ? 3 : 4;
  }
  if ($4_1 >>> 0 > HEAP32[$0_1 >> 2] - $3_1 >>> 0) {
   $2($0_1, $3_1, $4_1, 1, 1);
   $2_1 = HEAP32[$0_1 + 4 >> 2];
  }
  $2_1 = $2_1 + $3_1 | 0;
  block2 : {
   if ($1_1 >>> 0 >= 128) {
    $6_1 = $1_1 & 63 | -128;
    $5_1 = $1_1 >>> 6 | 0;
    if ($1_1 >>> 0 < 2048) {
     HEAP8[$2_1 + 1 | 0] = $6_1;
     HEAP8[$2_1 | 0] = $5_1 | 192;
     break block2;
    }
    $7_1 = $1_1 >>> 12 | 0;
    $5_1 = $5_1 & 63 | -128;
    if ($1_1 >>> 0 <= 65535) {
     HEAP8[$2_1 + 2 | 0] = $6_1;
     HEAP8[$2_1 + 1 | 0] = $5_1;
     HEAP8[$2_1 | 0] = $7_1 | 224;
     break block2;
    }
    HEAP8[$2_1 + 3 | 0] = $6_1;
    HEAP8[$2_1 + 2 | 0] = $5_1;
    HEAP8[$2_1 + 1 | 0] = $7_1 & 63 | -128;
    HEAP8[$2_1 | 0] = $1_1 >>> 18 | -16;
    break block2;
   }
   HEAP8[$2_1 | 0] = $1_1;
  }
  HEAP32[$0_1 + 8 >> 2] = $3_1 + $4_1;
 }
 
 function $48($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0;
  $3_1 = global$0 - 16 | 0;
  global$0 = $3_1;
  block : {
   block2 : {
    if ($2_1 & 1) {
     $2_1 = $2_1 >>> 1 | 0;
     $8($3_1 + 4 | 0, $2_1, 0, 1, 1);
     $4_1 = HEAP32[$3_1 + 8 >> 2];
     if (HEAP32[$3_1 + 4 >> 2] == 1) {
      break block
     }
     $5_1 = HEAP32[$3_1 + 12 >> 2];
     $6_1 = !$2_1;
     block1 : {
      if ($6_1) {
       break block1
      }
      if ($6_1) {
       break block1
      }
      $159($5_1, $1_1, $2_1);
     }
     HEAP32[$0_1 + 8 >> 2] = $2_1;
     HEAP32[$0_1 + 4 >> 2] = $5_1;
     HEAP32[$0_1 >> 2] = $4_1;
     break block2;
    }
    $121($0_1, $1_1, $2_1);
   }
   global$0 = $3_1 + 16 | 0;
   return;
  }
  $117($4_1, HEAP32[$3_1 + 12 >> 2]);
  wasm2js_trap();
 }
 
 function $49($0_1) {
  var $1_1 = 0;
  $1_1 = global$0 - 16 | 0;
  global$0 = $1_1;
  $11($1_1 + 8 | 0, $0_1, HEAP32[$0_1 >> 2], 1, 4, 52);
  $0_1 = HEAP32[$1_1 + 8 >> 2];
  if (($0_1 | 0) != -1) {
   $117($0_1, HEAP32[$1_1 + 12 >> 2]);
   wasm2js_trap();
  }
  global$0 = $1_1 + 16 | 0;
 }
 
 function $50($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0;
  $2_1 = global$0 - 16 | 0;
  global$0 = $2_1;
  $3_1 = HEAPU8[$1_1 | 0];
  HEAP8[$1_1 | 0] = 1;
  HEAP8[$2_1 + 15 | 0] = $3_1;
  if (($3_1 | 0) == 1) {
   $0_1 = global$0 - 16 | 0;
   global$0 = $0_1;
   HEAP32[$0_1 + 12 >> 2] = 1050635;
   HEAP32[$0_1 + 8 >> 2] = $2_1 + 15;
   $126($0_1 + 8 | 0, 1059732, $0_1 + 12 | 0, 1059732, 1053742, 65, 1053776);
   wasm2js_trap();
  }
  HEAP32[$0_1 + 4 >> 2] = $1_1;
  HEAP32[$0_1 >> 2] = 0;
  global$0 = $2_1 + 16 | 0;
 }
 
 function $51($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0;
  $3_1 = 3;
  block1 : {
   block : {
    if (($1_1 | $2_1) < 0) {
     break block
    }
    $4_1 = HEAP32[$0_1 + 524 >> 2];
    if (($4_1 | 0) <= ($1_1 | 0)) {
     break block
    }
    if (HEAP32[$0_1 + 528 >> 2] <= ($2_1 | 0)) {
     break block
    }
    $1_1 = Math_imul($2_1, $4_1) + $1_1 | 0;
    $2_1 = HEAP32[$0_1 + 104 >> 2];
    if ($1_1 >>> 0 >= $2_1 >>> 0) {
     break block1
    }
    $3_1 = HEAPU8[$1_1 + HEAP32[$0_1 + 100 >> 2] | 0];
   }
   return $3_1;
  }
  $135($1_1, $2_1, 1053860);
  wasm2js_trap();
 }
 
 function $52($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0;
  $2_1 = ($2_1 | 0) > 0 ? $2_1 : 0;
  $3_1 = HEAP32[$0_1 + 528 >> 2] - 1 | 0;
  block : {
   if (($2_1 | 0) < ($3_1 | 0)) {
    while (1) {
     $4_1 = $51($0_1, $1_1, $2_1) & 255;
     if ($4_1 >>> 0 > 27) {
      break block
     }
     if (!(1 << $4_1 & 134498689)) {
      break block
     }
     $2_1 = $2_1 + 1 | 0;
     if (($3_1 | 0) != ($2_1 | 0)) {
      continue
     }
     break;
    }
   }
   $2_1 = $3_1;
  }
  return $2_1;
 }
 
 function $53($0_1, $1_1, $2_1, $3_1) {
  var $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0;
  $6_1 = $2_1 + 1 | 0;
  if (($6_1 | 0) > ($2_1 | 0)) {
   $7_1 = ($1_1 + $3_1 | 0) <= ($1_1 | 0);
   while (1) {
    $5_1 = $3_1;
    $4_1 = $1_1;
    if (!$7_1) {
     while (1) {
      if (!($51($0_1, $4_1, $2_1) & 255)) {
       $54($0_1, $4_1, $2_1, 22)
      }
      $4_1 = $4_1 + 1 | 0;
      $5_1 = $5_1 - 1 | 0;
      if ($5_1) {
       continue
      }
      break;
     }
    }
    $2_1 = $2_1 + 1 | 0;
    if (($6_1 | 0) != ($2_1 | 0)) {
     continue
    }
    break;
   };
  }
 }
 
 function $54($0_1, $1_1, $2_1, $3_1) {
  var $4_1 = 0, $5_1 = 0;
  block1 : {
   block : {
    if (($1_1 | $2_1) < 0) {
     break block
    }
    $4_1 = HEAP32[$0_1 + 524 >> 2];
    if (($4_1 | 0) <= ($1_1 | 0)) {
     break block
    }
    if (!$1_1) {
     break block
    }
    $5_1 = HEAP32[$0_1 + 528 >> 2];
    if (($5_1 | 0) <= ($2_1 | 0)) {
     break block
    }
    if (($4_1 - 1 | 0) == ($1_1 | 0)) {
     break block
    }
    if (($5_1 - 1 | 0) == ($2_1 | 0)) {
     break block
    }
    $1_1 = Math_imul($2_1, $4_1) + $1_1 | 0;
    $2_1 = HEAP32[$0_1 + 104 >> 2];
    if ($1_1 >>> 0 >= $2_1 >>> 0) {
     break block1
    }
    HEAP8[$1_1 + HEAP32[$0_1 + 100 >> 2] | 0] = $3_1;
   }
   return;
  }
  $135($1_1, $2_1, 1053876);
  wasm2js_trap();
 }
 
 function $55($0_1, $1_1, $2_1, $3_1, $4_1) {
  var $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = Math_fround(0), $12_1 = Math_fround(0);
  $8_1 = HEAP32[$0_1 + 612 >> 2];
  HEAP32[$0_1 + 612 >> 2] = $8_1 + 1;
  $9_1 = $1_1 & 255;
  $5_1 = $9_1 << 2;
  $10_1 = HEAP32[$5_1 + 1059064 >> 2];
  $11_1 = HEAPF32[$5_1 + 1059020 >> 2];
  $12_1 = HEAPF32[$5_1 + 1058976 >> 2];
  $7_1 = HEAP32[$0_1 + 164 >> 2];
  if (($7_1 | 0) == HEAP32[$0_1 + 156 >> 2]) {
   $5_1 = global$0 - 16 | 0;
   global$0 = $5_1;
   $6_1 = $0_1 + 156 | 0;
   $11($5_1 + 8 | 0, $6_1, HEAP32[$6_1 >> 2], 1, 4, 72);
   $6_1 = HEAP32[$5_1 + 8 >> 2];
   if (($6_1 | 0) != -1) {
    $117($6_1, HEAP32[$5_1 + 12 >> 2]);
    wasm2js_trap();
   }
   global$0 = $5_1 + 16 | 0;
  }
  $5_1 = HEAP32[$0_1 + 160 >> 2] + Math_imul($7_1, 72) | 0;
  HEAP32[$5_1 + 52 >> 2] = 0;
  HEAP32[$5_1 + 56 >> 2] = 0;
  HEAP32[$5_1 + 48 >> 2] = (Math_imul($2_1, 31) >>> 0) % 97;
  HEAPF32[$5_1 + 36 >> 2] = $4_1;
  HEAP32[$5_1 + 32 >> 2] = $10_1;
  HEAP32[$5_1 + 28 >> 2] = $10_1;
  HEAP32[$5_1 + 20 >> 2] = 0;
  HEAP32[$5_1 + 24 >> 2] = 0;
  HEAPF32[$5_1 + 16 >> 2] = $11_1;
  HEAPF32[$5_1 + 12 >> 2] = $12_1;
  HEAP32[$5_1 >> 2] = $8_1;
  HEAP8[$5_1 + 57 | 0] = 0;
  HEAP8[$5_1 + 58 | 0] = 0;
  HEAP8[$5_1 + 59 | 0] = 0;
  HEAP8[$5_1 + 60 | 0] = 0;
  HEAP8[$5_1 + 61 | 0] = 0;
  HEAP8[$5_1 + 62 | 0] = 0;
  HEAP8[$5_1 + 63 | 0] = 0;
  HEAP8[$5_1 + 64 | 0] = 0;
  HEAP8[$5_1 + 68 | 0] = ($9_1 | 0) == 1;
  HEAP16[$5_1 + 66 >> 1] = 1;
  HEAP8[$5_1 + 65 | 0] = $1_1;
  $4_1 = Math_fround(Math_fround(Math_fround($3_1 | 0) * Math_fround(32.0)) - $11_1);
  HEAPF32[$5_1 + 44 >> 2] = $4_1;
  HEAPF32[$5_1 + 8 >> 2] = $4_1;
  $4_1 = Math_fround(Math_fround(Math_fround(Math_fround($2_1 | 0) * Math_fround(32.0)) + Math_fround(16.0)) + Math_fround($12_1 * Math_fround(-.5)));
  HEAPF32[$5_1 + 40 >> 2] = $4_1;
  HEAPF32[$5_1 + 4 >> 2] = $4_1;
  HEAP32[$0_1 + 164 >> 2] = $7_1 + 1;
 }
 
 function $56($0_1, $1_1, $2_1, $3_1) {
  var $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0;
  $5_1 = global$0 + -64 | 0;
  global$0 = $5_1;
  $4_1 = Math_imul($2_1, $3_1);
  $9($5_1 + 4 | 0, $4_1);
  $9($5_1 + 16 | 0, $4_1);
  $9($5_1 + 28 | 0, $4_1);
  $11_1 = ($3_1 >>> 2 | 0) + (($3_1 & 3) != 0) | 0;
  $12_1 = ($2_1 >>> 2 | 0) + (($2_1 & 3) != 0) | 0;
  $9($5_1 + 40 | 0, Math_imul($11_1, $12_1));
  $8_1 = $5_1 + 52 | 0;
  $6_1 = global$0 - 32 | 0;
  global$0 = $6_1;
  block5 : {
   block4 : {
    block : {
     block3 : {
      if ($3_1 & 65535) {
       $8($6_1 + 20 | 0, $2_1, 0, 2, 2);
       $4_1 = HEAP32[$6_1 + 24 >> 2];
       if (HEAP32[$6_1 + 20 >> 2] == 1) {
        break block
       }
       HEAP32[$6_1 + 16 >> 2] = 0;
       HEAP32[$6_1 + 12 >> 2] = HEAP32[$6_1 + 28 >> 2];
       HEAP32[$6_1 + 8 >> 2] = $4_1;
       $7_1 = $6_1 + 8 | 0;
       $4_1 = HEAP32[$7_1 + 8 >> 2];
       if (HEAP32[$7_1 >> 2] - $4_1 >>> 0 < $2_1 >>> 0) {
        $2($7_1, $4_1, $2_1, 2, 2);
        $4_1 = HEAP32[$7_1 + 8 >> 2];
       }
       $9_1 = HEAP32[$7_1 + 4 >> 2] + ($4_1 << 1) | 0;
       block2 : {
        block1 : {
         if ($2_1 >>> 0 >= 2) {
          $10_1 = $2_1 - 1 | 0;
          while (1) {
           HEAP16[$9_1 >> 1] = $3_1;
           $9_1 = $9_1 + 2 | 0;
           $10_1 = $10_1 - 1 | 0;
           if ($10_1) {
            continue
           }
           break;
          };
          $4_1 = ($2_1 + $4_1 | 0) - 1 | 0;
          break block1;
         }
         if (!$2_1) {
          break block2
         }
        }
        HEAP16[$9_1 >> 1] = $3_1;
        $4_1 = $4_1 + 1 | 0;
       }
       HEAP32[$7_1 + 8 >> 2] = $4_1;
       HEAP32[$8_1 + 8 >> 2] = HEAP32[$6_1 + 16 >> 2];
       $4_1 = HEAP32[$6_1 + 12 >> 2];
       HEAP32[$8_1 >> 2] = HEAP32[$6_1 + 8 >> 2];
       HEAP32[$8_1 + 4 >> 2] = $4_1;
       break block3;
      }
      $8($6_1 + 20 | 0, $2_1, 1, 2, 2);
      $4_1 = HEAP32[$6_1 + 24 >> 2];
      if (HEAP32[$6_1 + 20 >> 2] == 1) {
       break block4
      }
      $7_1 = HEAP32[$6_1 + 28 >> 2];
      HEAP32[$8_1 + 8 >> 2] = $2_1;
      HEAP32[$8_1 + 4 >> 2] = $7_1;
      HEAP32[$8_1 >> 2] = $4_1;
     }
     global$0 = $6_1 + 32 | 0;
     break block5;
    }
    $117($4_1, HEAP32[$6_1 + 28 >> 2]);
    wasm2js_trap();
   }
   $117($4_1, HEAP32[$6_1 + 28 >> 2]);
   wasm2js_trap();
  }
  HEAP8[$0_1 + 655 | 0] = 0;
  HEAP8[$0_1 + 656 | 0] = 0;
  HEAP8[$0_1 + 657 | 0] = 0;
  HEAP8[$0_1 + 658 | 0] = 0;
  HEAP32[$0_1 + 648 >> 2] = 0;
  HEAP32[$0_1 + 652 >> 2] = 0;
  HEAP8[$0_1 + 669 | 0] = $1_1;
  HEAP32[$0_1 + 528 >> 2] = $3_1;
  HEAP32[$0_1 + 524 >> 2] = $2_1;
  HEAP32[$0_1 + 520 >> 2] = $1_1 & 255;
  $4_1 = HEAP32[$5_1 + 8 >> 2];
  $2_1 = 0;
  HEAP32[$0_1 + 96 >> 2] = $2_1 | HEAP32[$5_1 + 4 >> 2];
  HEAP32[$0_1 + 100 >> 2] = $4_1;
  HEAP32[$0_1 + 104 >> 2] = HEAP32[$5_1 + 12 >> 2];
  $4_1 = HEAP32[$5_1 + 20 >> 2];
  HEAP32[$0_1 + 108 >> 2] = HEAP32[$5_1 + 16 >> 2];
  HEAP32[$0_1 + 112 >> 2] = $4_1;
  HEAP32[$0_1 + 116 >> 2] = HEAP32[$5_1 + 24 >> 2];
  $4_1 = HEAP32[$5_1 + 32 >> 2];
  HEAP32[$0_1 + 120 >> 2] = HEAP32[$5_1 + 28 >> 2];
  HEAP32[$0_1 + 124 >> 2] = $4_1;
  HEAP32[$0_1 + 128 >> 2] = HEAP32[$5_1 + 36 >> 2];
  HEAP32[$0_1 + 532 >> 2] = $12_1;
  HEAP32[$0_1 + 536 >> 2] = $11_1;
  HEAP32[$0_1 + 540 >> 2] = -1;
  HEAP32[$0_1 + 396 >> 2] = 0;
  HEAP32[$0_1 + 400 >> 2] = 0;
  HEAP32[$0_1 + 404 >> 2] = 1101004800;
  HEAP32[$0_1 + 408 >> 2] = 1105199104;
  HEAP32[$0_1 + 412 >> 2] = 0;
  HEAP32[$0_1 + 416 >> 2] = 0;
  HEAP32[$0_1 + 420 >> 2] = 1065353216;
  HEAP32[$0_1 + 424 >> 2] = 0;
  HEAP32[$0_1 + 428 >> 2] = 0;
  HEAP32[$0_1 + 432 >> 2] = 0;
  HEAP32[$0_1 + 436 >> 2] = 6;
  HEAP32[$0_1 + 440 >> 2] = 6;
  HEAP32[$0_1 + 444 >> 2] = 60;
  HEAP32[$0_1 + 448 >> 2] = 1200;
  HEAP32[$0_1 + 452 >> 2] = 1200;
  HEAP32[$0_1 + 456 >> 2] = 0;
  HEAP32[$0_1 + 460 >> 2] = 5;
  HEAP32[$0_1 + 464 >> 2] = 9;
  HEAP32[$0_1 + 140 >> 2] = HEAP32[$5_1 + 48 >> 2];
  $4_1 = HEAP32[$5_1 + 44 >> 2];
  HEAP32[$0_1 + 132 >> 2] = HEAP32[$5_1 + 40 >> 2];
  HEAP32[$0_1 + 136 >> 2] = $4_1;
  $4_1 = HEAP32[$5_1 + 56 >> 2];
  HEAP32[$0_1 + 144 >> 2] = HEAP32[$5_1 + 52 >> 2];
  HEAP32[$0_1 + 148 >> 2] = $4_1;
  HEAP32[$0_1 + 152 >> 2] = HEAP32[$5_1 + 60 >> 2];
  $160($0_1 + 468 | 0, 0, 40);
  HEAP16[$0_1 + 510 >> 1] = 0;
  HEAP16[$0_1 + 512 >> 1] = 0;
  HEAP16[$0_1 + 508 >> 1] = 257;
  HEAP8[$0_1 + 513 | 0] = 0;
  HEAP8[$0_1 + 514 | 0] = 0;
  HEAP8[$0_1 + 515 | 0] = 0;
  HEAP8[$0_1 + 516 | 0] = 0;
  HEAP32[$0_1 + 164 >> 2] = 0;
  HEAP32[$0_1 + 156 >> 2] = 0;
  HEAP32[$0_1 + 160 >> 2] = 4;
  HEAP32[$0_1 + 552 >> 2] = 0;
  HEAP32[$0_1 + 544 >> 2] = 6;
  HEAP32[$0_1 + 548 >> 2] = 0;
  HEAP32[$0_1 + 184 >> 2] = 4;
  HEAP32[$0_1 + 188 >> 2] = 0;
  HEAP32[$0_1 + 176 >> 2] = 0;
  HEAP32[$0_1 + 180 >> 2] = 0;
  HEAP32[$0_1 + 168 >> 2] = 0;
  HEAP32[$0_1 + 172 >> 2] = 4;
  HEAP8[$0_1 + 71 | 0] = 2;
  HEAP8[$0_1 + 659 | 0] = 0;
  HEAP32[$0_1 + 304 >> 2] = 4;
  HEAP32[$0_1 + 308 >> 2] = 0;
  HEAP32[$0_1 + 296 >> 2] = 0;
  HEAP32[$0_1 + 300 >> 2] = 0;
  HEAP32[$0_1 + 288 >> 2] = 0;
  HEAP32[$0_1 + 292 >> 2] = 4;
  HEAP32[$0_1 + 280 >> 2] = 4;
  HEAP32[$0_1 + 284 >> 2] = 0;
  HEAP32[$0_1 + 272 >> 2] = 0;
  HEAP32[$0_1 + 276 >> 2] = 0;
  HEAP32[$0_1 + 264 >> 2] = 0;
  HEAP32[$0_1 + 268 >> 2] = 4;
  HEAP32[$0_1 + 256 >> 2] = 4;
  HEAP32[$0_1 + 260 >> 2] = 0;
  HEAP32[$0_1 + 248 >> 2] = 0;
  HEAP32[$0_1 + 252 >> 2] = 0;
  HEAP32[$0_1 + 240 >> 2] = 0;
  HEAP32[$0_1 + 244 >> 2] = 4;
  HEAP32[$0_1 + 232 >> 2] = 4;
  HEAP32[$0_1 + 236 >> 2] = 0;
  HEAP32[$0_1 + 224 >> 2] = 0;
  HEAP32[$0_1 + 228 >> 2] = 0;
  HEAP32[$0_1 + 216 >> 2] = 0;
  HEAP32[$0_1 + 220 >> 2] = 4;
  HEAP32[$0_1 + 208 >> 2] = 4;
  HEAP32[$0_1 + 212 >> 2] = 0;
  HEAP32[$0_1 + 200 >> 2] = 0;
  HEAP32[$0_1 + 204 >> 2] = 0;
  HEAP32[$0_1 + 192 >> 2] = 0;
  HEAP32[$0_1 + 196 >> 2] = 4;
  HEAP32[$0_1 + 572 >> 2] = 0;
  HEAP32[$0_1 + 576 >> 2] = 0;
  HEAP32[$0_1 + 564 >> 2] = 0;
  HEAP32[$0_1 + 568 >> 2] = 0;
  HEAP32[$0_1 + 556 >> 2] = 0;
  HEAP32[$0_1 + 560 >> 2] = 0;
  HEAP32[$0_1 + 580 >> 2] = 4800;
  HEAP16[$0_1 + 660 >> 1] = 0;
  HEAP32[$0_1 + 584 >> 2] = 0;
  HEAP32[$0_1 + 588 >> 2] = 0;
  HEAP32[$0_1 + 592 >> 2] = 0;
  HEAP32[$0_1 + 88 >> 2] = 0;
  HEAP32[$0_1 + 92 >> 2] = 0;
  HEAP32[$0_1 + 320 >> 2] = 0;
  HEAP32[$0_1 + 312 >> 2] = 0;
  HEAP32[$0_1 + 316 >> 2] = 1;
  HEAP32[$0_1 + 596 >> 2] = 330;
  HEAP32[$0_1 + 600 >> 2] = 1;
  HEAP32[$0_1 + 604 >> 2] = 0;
  HEAP32[$0_1 + 608 >> 2] = 0;
  HEAP16[$0_1 + 662 >> 1] = 0;
  HEAP16[$0_1 + 664 >> 1] = 0;
  HEAP8[$0_1 + 665 | 0] = 0;
  HEAP8[$0_1 + 666 | 0] = 0;
  HEAP8[$0_1 + 667 | 0] = 0;
  HEAP8[$0_1 + 668 | 0] = 0;
  HEAP32[$0_1 + 620 >> 2] = 0;
  HEAP32[$0_1 + 624 >> 2] = 0;
  HEAP32[$0_1 + 612 >> 2] = 1;
  HEAP32[$0_1 + 616 >> 2] = 0;
  HEAP32[$0_1 + 80 >> 2] = 1;
  HEAP32[$0_1 + 84 >> 2] = 0;
  HEAP32[$0_1 + 72 >> 2] = 1;
  HEAP32[$0_1 + 76 >> 2] = 0;
  HEAP32[$0_1 + 644 >> 2] = 0;
  HEAP32[$0_1 + 636 >> 2] = -1;
  HEAP32[$0_1 + 640 >> 2] = 0;
  HEAP32[$0_1 + 628 >> 2] = 0;
  HEAP32[$0_1 + 632 >> 2] = 0;
  HEAP32[$0_1 >> 2] = 0;
  HEAP32[$0_1 + 388 >> 2] = 4;
  HEAP32[$0_1 + 392 >> 2] = 0;
  HEAP32[$0_1 + 380 >> 2] = 0;
  HEAP32[$0_1 + 384 >> 2] = 0;
  HEAP32[$0_1 + 372 >> 2] = 0;
  HEAP32[$0_1 + 376 >> 2] = 4;
  HEAP32[$0_1 + 364 >> 2] = 4;
  HEAP32[$0_1 + 368 >> 2] = 0;
  HEAP32[$0_1 + 356 >> 2] = 0;
  HEAP32[$0_1 + 360 >> 2] = 0;
  HEAP32[$0_1 + 348 >> 2] = 0;
  HEAP32[$0_1 + 352 >> 2] = 4;
  HEAP32[$0_1 + 340 >> 2] = 4;
  HEAP32[$0_1 + 344 >> 2] = 0;
  HEAP32[$0_1 + 332 >> 2] = 0;
  HEAP32[$0_1 + 336 >> 2] = 0;
  HEAP32[$0_1 + 324 >> 2] = 0;
  HEAP32[$0_1 + 328 >> 2] = 4;
  global$0 = $5_1 - -64 | 0;
 }
 
 function $57($0_1, $1_1, $2_1, $3_1, $4_1, $5_1, $6_1, $7_1, $8_1, $9_1) {
  var $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0, $14_1 = 0, $15_1 = 0, $16_1 = 0, $17_1 = 0, $18_1 = 0;
  $11_1 = global$0 - 16 | 0;
  global$0 = $11_1;
  $16_1 = HEAP32[$0_1 + 612 >> 2];
  HEAP32[$0_1 + 612 >> 2] = $16_1 + 1;
  $8($11_1 + 4 | 0, $7_1, 0, 4, 8);
  $17_1 = HEAP32[$11_1 + 8 >> 2];
  if (HEAP32[$11_1 + 4 >> 2] != 1) {
   $18_1 = HEAP32[$11_1 + 12 >> 2];
   block : {
    if (!$7_1) {
     break block
    }
    $12_1 = $7_1 << 3;
    if (!$12_1) {
     break block
    }
    $159($18_1, $6_1, $12_1);
   }
   $10_1 = global$0 - 32 | 0;
   global$0 = $10_1;
   $12_1 = ($9_1 << 3) + $8_1 | 0;
   $8($10_1 + 20 | 0, $12_1 - $8_1 >>> 3 | 0, 0, 4, 8);
   $6_1 = HEAP32[$10_1 + 24 >> 2];
   if (HEAP32[$10_1 + 20 >> 2] == 1) {
    $117($6_1, HEAP32[$10_1 + 28 >> 2]);
    wasm2js_trap();
   }
   $15_1 = $11_1 + 4 | 0;
   HEAP32[$10_1 + 16 >> 2] = 0;
   HEAP32[$10_1 + 12 >> 2] = HEAP32[$10_1 + 28 >> 2];
   HEAP32[$10_1 + 8 >> 2] = $6_1;
   $13_1 = $10_1 + 8 | 0;
   $9_1 = HEAP32[$13_1 + 8 >> 2];
   $14_1 = $12_1 - $8_1 >>> 3 | 0;
   if ($14_1 >>> 0 > HEAP32[$13_1 >> 2] - $9_1 >>> 0) {
    $2($13_1, $9_1, $14_1, 4, 8);
    $9_1 = HEAP32[$13_1 + 8 >> 2];
   }
   if (($8_1 | 0) != ($12_1 | 0)) {
    $12_1 = $9_1 + $14_1 | 0;
    $9_1 = HEAP32[$13_1 + 4 >> 2] + ($9_1 << 3) | 0;
    while (1) {
     $6_1 = HEAPU8[$8_1 | 0];
     HEAP32[$9_1 >> 2] = HEAP32[$8_1 + 4 >> 2];
     HEAP32[$9_1 + 4 >> 2] = $6_1;
     $8_1 = $8_1 + 8 | 0;
     $9_1 = $9_1 + 8 | 0;
     $14_1 = $14_1 - 1 | 0;
     if ($14_1) {
      continue
     }
     break;
    };
    $9_1 = $12_1;
   }
   HEAP32[$13_1 + 8 >> 2] = $9_1;
   HEAP32[$15_1 + 8 >> 2] = HEAP32[$10_1 + 16 >> 2];
   $6_1 = HEAP32[$10_1 + 12 >> 2];
   HEAP32[$15_1 >> 2] = HEAP32[$10_1 + 8 >> 2];
   HEAP32[$15_1 + 4 >> 2] = $6_1;
   global$0 = $10_1 + 32 | 0;
   $6_1 = HEAP32[$0_1 + 260 >> 2];
   if (($6_1 | 0) == HEAP32[$0_1 + 252 >> 2]) {
    $49($0_1 + 252 | 0)
   }
   HEAP32[$0_1 + 260 >> 2] = $6_1 + 1;
   $8_1 = HEAP32[$0_1 + 256 >> 2] + Math_imul($6_1, 52) | 0;
   HEAP32[$8_1 + 8 >> 2] = $7_1;
   HEAP32[$8_1 + 4 >> 2] = $18_1;
   HEAP32[$8_1 >> 2] = $17_1;
   $6_1 = HEAP32[$11_1 + 8 >> 2];
   HEAP32[$8_1 + 12 >> 2] = HEAP32[$11_1 + 4 >> 2];
   HEAP32[$8_1 + 16 >> 2] = $6_1;
   HEAP32[$8_1 + 20 >> 2] = HEAP32[$11_1 + 12 >> 2];
   HEAP8[$8_1 + 48 | 0] = $1_1;
   HEAP32[$8_1 + 44 >> 2] = 0;
   HEAPF32[$8_1 + 40 >> 2] = Math_fround($5_1 | 0) * Math_fround(32.0);
   HEAP32[$8_1 + 32 >> 2] = $16_1;
   HEAP32[$8_1 + 28 >> 2] = $3_1;
   HEAP32[$8_1 + 24 >> 2] = $2_1;
   HEAPF32[$8_1 + 36 >> 2] = Math_fround(Math_fround($4_1 | 0) * Math_fround(32.0)) + Math_fround(16.0);
   global$0 = $11_1 + 16 | 0;
   return;
  }
  $117($17_1, HEAP32[$11_1 + 12 >> 2]);
  wasm2js_trap();
 }
 
 function $58($0_1, $1_1, $2_1, $3_1, $4_1, $5_1) {
  var $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0;
  $59($0_1, $1_1, $2_1, $3_1, $4_1, 0);
  $2_1 = $153(Math_fround($2_1 + Math_fround($4_1 * Math_fround(.550000011920929))));
  $8_1 = Math_fround(Math_abs($1_1)) < Math_fround(2147483648.0) ? ~~$1_1 : -2147483648;
  $1_1 = Math_fround($3_1 * Math_fround(.7200000286102295));
  if (Math_fround(Math_abs($1_1)) < Math_fround(2147483648.0)) {
   $7_1 = ~~$1_1
  } else {
   $7_1 = -2147483648
  }
  $6_1 = $8_1 - $7_1 | 0;
  $7_1 = $8_1 + $7_1 | 0;
  block : {
   if (($6_1 | 0) > ($7_1 | 0)) {
    break block
   }
   $8_1 = Math_fround(Math_abs($2_1)) < Math_fround(2147483648.0) ? ~~$2_1 : -2147483648;
   $10_1 = $8_1 + 1 | 0;
   $12_1 = ($10_1 | 0) >= ($8_1 + 3 | 0);
   while (1) {
    if (($51($0_1, $6_1, $8_1) & 255) != 3) {
     $54($0_1, $6_1, $8_1, $5_1)
    }
    if (!$12_1) {
     $9_1 = 0;
     while (1) {
      $11_1 = $9_1 + $10_1 | 0;
      if (!($51($0_1, $6_1, $11_1) & 255)) {
       $54($0_1, $6_1, $11_1, $5_1)
      }
      $9_1 = $9_1 + 1 | 0;
      if (($9_1 | 0) != 2) {
       continue
      }
      break;
     };
    }
    if (($6_1 | 0) >= ($7_1 | 0)) {
     break block
    }
    $6_1 = (($6_1 | 0) < ($7_1 | 0)) + $6_1 | 0;
    if (($7_1 | 0) >= ($6_1 | 0)) {
     continue
    }
    break;
   };
  }
 }
 
 function $59($0_1, $1_1, $2_1, $3_1, $4_1, $5_1) {
  var $6_1 = Math_fround(0), $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = Math_fround(0);
  block : {
   $6_1 = Math_fround(Math_floor(Math_fround($2_1 - $4_1)));
   if (Math_fround(Math_abs($6_1)) < Math_fround(2147483648.0)) {
    $7_1 = ~~$6_1
   } else {
    $7_1 = -2147483648
   }
   $6_1 = Math_fround(Math_ceil(Math_fround($2_1 + $4_1)));
   if (Math_fround(Math_abs($6_1)) < Math_fround(2147483648.0)) {
    $9_1 = ~~$6_1
   } else {
    $9_1 = -2147483648
   }
   if (($7_1 | 0) > ($9_1 | 0)) {
    break block
   }
   $6_1 = Math_fround(Math_ceil(Math_fround($1_1 + $3_1)));
   if (Math_fround(Math_abs($6_1)) < Math_fround(2147483648.0)) {
    $10_1 = ~~$6_1
   } else {
    $10_1 = -2147483648
   }
   $6_1 = Math_fround(Math_floor(Math_fround($1_1 - $3_1)));
   if (Math_fround(Math_abs($6_1)) < Math_fround(2147483648.0)) {
    $11_1 = ~~$6_1
   } else {
    $11_1 = -2147483648
   }
   while (1) {
    block1 : {
     if (($11_1 | 0) > ($10_1 | 0)) {
      break block1
     }
     $6_1 = Math_fround(Math_fround(Math_fround($7_1 | 0) - $2_1) / $4_1);
     $6_1 = Math_fround($6_1 * $6_1);
     $8_1 = $11_1;
     while (1) {
      $12_1 = Math_fround(Math_fround(Math_fround($8_1 | 0) - $1_1) / $3_1);
      block2 : {
       if (!(Math_fround($6_1 + Math_fround($12_1 * $12_1)) <= Math_fround(1.0))) {
        break block2
       }
       if (($51($0_1, $8_1, $7_1) & 255) == 3) {
        break block2
       }
       $54($0_1, $8_1, $7_1, $5_1);
      }
      if (($8_1 | 0) >= ($10_1 | 0)) {
       break block1
      }
      $8_1 = (($8_1 | 0) < ($10_1 | 0)) + $8_1 | 0;
      if (($10_1 | 0) >= ($8_1 | 0)) {
       continue
      }
      break;
     };
    }
    if (($7_1 | 0) >= ($9_1 | 0)) {
     break block
    }
    $7_1 = (($7_1 | 0) < ($9_1 | 0)) + $7_1 | 0;
    if (($9_1 | 0) >= ($7_1 | 0)) {
     continue
    }
    break;
   };
  }
 }
 
 function $60($0_1, $1_1, $2_1, $3_1, $4_1, $5_1) {
  var $6_1 = 0;
  if (($3_1 | 0) > 0) {
   while (1) {
    $6_1 = $51($0_1, $1_1, $2_1) & 255;
    block : {
     if ($6_1 >>> 0 > 27) {
      break block
     }
     if (!(1 << $6_1 & 138759041)) {
      break block
     }
     $61($0_1, 0, $1_1, $2_1, 0);
    }
    $1_1 = $1_1 + $4_1 | 0;
    $2_1 = $2_1 + $5_1 | 0;
    $3_1 = $3_1 - 1 | 0;
    if ($3_1) {
     continue
    }
    break;
   }
  }
 }
 
 function $61($0_1, $1_1, $2_1, $3_1, $4_1) {
  var $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0;
  $8_1 = HEAP32[$0_1 + 612 >> 2];
  HEAP32[$0_1 + 612 >> 2] = $8_1 + 1;
  $5_1 = (Math_imul($3_1, 13) + Math_imul($2_1, 7) | 0) % 60 | 0;
  $9_1 = ($5_1 | 0) < 0 ? $5_1 + 60 | 0 : $5_1;
  $7_1 = HEAP32[$0_1 + 176 >> 2];
  if (($7_1 | 0) == HEAP32[$0_1 + 168 >> 2]) {
   $5_1 = global$0 - 16 | 0;
   global$0 = $5_1;
   $6_1 = $0_1 + 168 | 0;
   $11($5_1 + 8 | 0, $6_1, HEAP32[$6_1 >> 2], 1, 4, 28);
   $6_1 = HEAP32[$5_1 + 8 >> 2];
   if (($6_1 | 0) != -1) {
    $117($6_1, HEAP32[$5_1 + 12 >> 2]);
    wasm2js_trap();
   }
   global$0 = $5_1 + 16 | 0;
  }
  HEAP32[$0_1 + 176 >> 2] = $7_1 + 1;
  $5_1 = HEAP32[$0_1 + 172 >> 2] + Math_imul($7_1, 28) | 0;
  HEAP8[$5_1 + 25 | 0] = 0;
  HEAP8[$5_1 + 24 | 0] = $1_1;
  HEAP32[$5_1 + 20 >> 2] = $9_1;
  HEAP32[$5_1 + 16 >> 2] = 0;
  HEAP32[$5_1 + 12 >> 2] = $4_1;
  HEAPF32[$5_1 + 8 >> 2] = Math_fround(Math_fround($3_1 | 0) * Math_fround(32.0)) + Math_fround(16.0);
  HEAPF32[$5_1 + 4 >> 2] = Math_fround(Math_fround($2_1 | 0) * Math_fround(32.0)) + Math_fround(16.0);
  HEAP32[$5_1 >> 2] = $8_1;
  if (($1_1 & 255) == 4) {
   HEAP32[$0_1 + 548 >> 2] = HEAP32[$0_1 + 548 >> 2] + 1
  }
 }
 
 function $62($0_1, $1_1, $2_1, $3_1, $4_1, $5_1) {
  var $6_1 = 0, $7_1 = 0, $8_1 = 0;
  $7_1 = $2_1 + $4_1 | 0;
  if (($7_1 | 0) > ($2_1 | 0)) {
   $8_1 = ($1_1 + $3_1 | 0) <= ($1_1 | 0);
   while (1) {
    $6_1 = $3_1;
    $4_1 = $1_1;
    if (!$8_1) {
     while (1) {
      $54($0_1, $4_1, $2_1, $5_1);
      $4_1 = $4_1 + 1 | 0;
      $6_1 = $6_1 - 1 | 0;
      if ($6_1) {
       continue
      }
      break;
     }
    }
    $2_1 = $2_1 + 1 | 0;
    if (($7_1 | 0) != ($2_1 | 0)) {
     continue
    }
    break;
   };
  }
 }
 
 function $63($0_1, $1_1, $2_1, $3_1, $4_1, $5_1) {
  var $6_1 = 0, $7_1 = 0;
  $6_1 = $51($0_1, $1_1, $2_1) & 255;
  block : {
   if ($6_1 >>> 0 > 27) {
    break block
   }
   if (!(1 << $6_1 & 138759041)) {
    break block
   }
   $54($0_1, $1_1, $2_1, 2);
  }
  $6_1 = $2_1 - 1 | 0;
  $7_1 = $51($0_1, $1_1, $6_1) & 255;
  if (!(1 << $7_1 & 138759041 ? $7_1 >>> 0 <= 27 : 0)) {
   $54($0_1, $1_1, $6_1, 0)
  }
  $7_1 = HEAP32[$0_1 + 612 >> 2];
  HEAP32[$0_1 + 612 >> 2] = $7_1 + 1;
  $6_1 = HEAP32[$0_1 + 248 >> 2];
  if (($6_1 | 0) == HEAP32[$0_1 + 240 >> 2]) {
   $38($0_1 + 240 | 0)
  }
  HEAP32[$0_1 + 248 >> 2] = $6_1 + 1;
  $0_1 = HEAP32[$0_1 + 244 >> 2] + Math_imul($6_1, 24) | 0;
  HEAP8[$0_1 + 21 | 0] = $5_1;
  HEAP8[$0_1 + 20 | 0] = 0;
  HEAPF32[$0_1 + 16 >> 2] = Math_fround($2_1 | 0) * Math_fround(32.0);
  HEAP32[$0_1 + 8 >> 2] = $7_1;
  HEAP32[$0_1 + 4 >> 2] = $4_1;
  HEAP32[$0_1 >> 2] = $3_1;
  HEAPF32[$0_1 + 12 >> 2] = Math_fround(Math_fround($1_1 | 0) * Math_fround(32.0)) + Math_fround(16.0);
 }
 
 function $64($0_1, $1_1, $2_1, $3_1, $4_1) {
  var $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0;
  block : {
   if (($2_1 | 0) > ($3_1 | 0)) {
    break block
   }
   $7_1 = (($4_1 | 0) / 2 | 0) + $1_1 | 0;
   $8_1 = ($4_1 | 0) <= 0;
   while (1) {
    $5_1 = $1_1;
    $6_1 = $4_1;
    if (!$8_1) {
     while (1) {
      if (($51($0_1, $5_1, $2_1) & 255) != 3) {
       $54($0_1, $5_1, $2_1, 0)
      }
      $5_1 = $5_1 + 1 | 0;
      $6_1 = $6_1 - 1 | 0;
      if ($6_1) {
       continue
      }
      break;
     }
    }
    $54($0_1, $7_1, $2_1, 8);
    if (($2_1 | 0) >= ($3_1 | 0)) {
     break block
    }
    $2_1 = (($2_1 | 0) < ($3_1 | 0)) + $2_1 | 0;
    if (($3_1 | 0) >= ($2_1 | 0)) {
     continue
    }
    break;
   };
  }
 }
 
 function $65($0_1, $1_1, $2_1, $3_1, $4_1, $5_1, $6_1, $7_1) {
  var $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0, $14_1 = 0, $15_1 = 0, $16_1 = 0;
  $11_1 = global$0 - 16 | 0;
  global$0 = $11_1;
  $15_1 = HEAP32[$0_1 + 612 >> 2];
  HEAP32[$0_1 + 612 >> 2] = $15_1 + 1;
  $8_1 = global$0 - 32 | 0;
  global$0 = $8_1;
  $13_1 = ($6_1 << 3) + $5_1 | 0;
  $8($8_1 + 20 | 0, $13_1 - $5_1 >>> 3 | 0, 0, 4, 8);
  $6_1 = HEAP32[$8_1 + 24 >> 2];
  if (HEAP32[$8_1 + 20 >> 2] == 1) {
   $117($6_1, HEAP32[$8_1 + 28 >> 2]);
   wasm2js_trap();
  }
  $14_1 = $11_1 + 4 | 0;
  HEAP32[$8_1 + 16 >> 2] = 0;
  HEAP32[$8_1 + 12 >> 2] = HEAP32[$8_1 + 28 >> 2];
  HEAP32[$8_1 + 8 >> 2] = $6_1;
  $12_1 = global$0 - 16 | 0;
  global$0 = $12_1;
  $6_1 = $8_1 + 8 | 0;
  $9_1 = HEAP32[$6_1 + 8 >> 2];
  $10_1 = $13_1 - $5_1 >>> 3 | 0;
  if ($10_1 >>> 0 > HEAP32[$6_1 >> 2] - $9_1 >>> 0) {
   $2($6_1, $9_1, $10_1, 4, 8);
   $9_1 = HEAP32[$6_1 + 8 >> 2];
  }
  $10_1 = HEAP32[$6_1 + 4 >> 2];
  HEAP32[$12_1 + 8 >> 2] = $9_1;
  HEAP32[$12_1 + 4 >> 2] = $6_1 + 8;
  HEAP32[$12_1 + 12 >> 2] = $10_1;
  $6_1 = $12_1 + 4 | 0;
  $10_1 = HEAP32[$6_1 + 4 >> 2];
  $16_1 = HEAP32[$6_1 >> 2];
  if (($5_1 | 0) != ($13_1 | 0)) {
   $9_1 = HEAP32[$6_1 + 8 >> 2] + ($10_1 << 3) | 0;
   $6_1 = $13_1 - $5_1 >>> 3 | 0;
   $10_1 = $10_1 + $6_1 | 0;
   while (1) {
    HEAPF32[$9_1 >> 2] = Math_fround(Math_fround(HEAP32[$5_1 >> 2]) * Math_fround(32.0)) + Math_fround(16.0);
    HEAPF32[$9_1 + 4 >> 2] = Math_fround(Math_fround(HEAP32[$5_1 + 4 >> 2]) * Math_fround(32.0)) + Math_fround(16.0);
    $5_1 = $5_1 + 8 | 0;
    $9_1 = $9_1 + 8 | 0;
    $6_1 = $6_1 - 1 | 0;
    if ($6_1) {
     continue
    }
    break;
   };
  }
  HEAP32[$16_1 >> 2] = $10_1;
  global$0 = $12_1 + 16 | 0;
  HEAP32[$14_1 + 8 >> 2] = HEAP32[$8_1 + 16 >> 2];
  $5_1 = HEAP32[$8_1 + 12 >> 2];
  HEAP32[$14_1 >> 2] = HEAP32[$8_1 + 8 >> 2];
  HEAP32[$14_1 + 4 >> 2] = $5_1;
  global$0 = $8_1 + 32 | 0;
  $6_1 = HEAP32[$0_1 + 272 >> 2];
  if (($6_1 | 0) == HEAP32[$0_1 + 264 >> 2]) {
   $49($0_1 + 264 | 0)
  }
  HEAP32[$0_1 + 272 >> 2] = $6_1 + 1;
  $5_1 = HEAP32[$11_1 + 8 >> 2];
  $6_1 = HEAP32[$0_1 + 268 >> 2] + Math_imul($6_1, 52) | 0;
  HEAP32[$6_1 >> 2] = HEAP32[$11_1 + 4 >> 2];
  HEAP32[$6_1 + 4 >> 2] = $5_1;
  HEAP32[$6_1 + 8 >> 2] = HEAP32[$11_1 + 12 >> 2];
  HEAP32[$6_1 + 36 >> 2] = 0;
  HEAP32[$6_1 + 40 >> 2] = 0;
  HEAP32[$6_1 + 32 >> 2] = Math_imul($7_1, 60);
  HEAPF32[$6_1 + 28 >> 2] = Math_fround($4_1 | 0) * Math_fround(32.0);
  HEAP32[$6_1 + 20 >> 2] = $15_1;
  HEAP32[$6_1 + 16 >> 2] = $2_1;
  HEAP32[$6_1 + 12 >> 2] = $1_1;
  HEAP8[$6_1 + 41 | 0] = 0;
  HEAP8[$6_1 + 42 | 0] = 0;
  HEAP8[$6_1 + 43 | 0] = 0;
  HEAP8[$6_1 + 44 | 0] = 0;
  HEAP8[$6_1 + 45 | 0] = 0;
  HEAP8[$6_1 + 46 | 0] = 0;
  HEAP8[$6_1 + 47 | 0] = 0;
  HEAP8[$6_1 + 48 | 0] = 0;
  HEAPF32[$6_1 + 24 >> 2] = Math_fround(Math_fround($3_1 | 0) * Math_fround(32.0)) + Math_fround(16.0);
  HEAP32[$0_1 + 548 >> 2] = HEAP32[$0_1 + 548 >> 2] + 1;
  global$0 = $11_1 + 16 | 0;
 }
 
 function $66($0_1, $1_1, $2_1, $3_1) {
  var $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0;
  $7_1 = HEAP32[$0_1 + 612 >> 2];
  HEAP32[$0_1 + 612 >> 2] = $7_1 + 1;
  $6_1 = HEAP32[$0_1 + 212 >> 2];
  if (($6_1 | 0) == HEAP32[$0_1 + 204 >> 2]) {
   $4_1 = global$0 - 16 | 0;
   global$0 = $4_1;
   $5_1 = $0_1 + 204 | 0;
   $11($4_1 + 8 | 0, $5_1, HEAP32[$5_1 >> 2], 1, 4, 16);
   $5_1 = HEAP32[$4_1 + 8 >> 2];
   if (($5_1 | 0) != -1) {
    $117($5_1, HEAP32[$4_1 + 12 >> 2]);
    wasm2js_trap();
   }
   global$0 = $4_1 + 16 | 0;
  }
  HEAP32[$0_1 + 212 >> 2] = $6_1 + 1;
  $0_1 = HEAP32[$0_1 + 208 >> 2] + ($6_1 << 4) | 0;
  HEAP8[$0_1 + 13 | 0] = 0;
  HEAP8[$0_1 + 12 | 0] = $3_1;
  HEAPF32[$0_1 + 8 >> 2] = Math_fround($2_1 | 0) * Math_fround(32.0);
  HEAP32[$0_1 >> 2] = $7_1;
  HEAPF32[$0_1 + 4 >> 2] = Math_fround(Math_fround($1_1 | 0) * Math_fround(32.0)) + Math_fround(16.0);
 }
 
 function $67($0_1, $1_1, $2_1, $3_1, $4_1, $5_1) {
  var $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0;
  $6_1 = $1_1 - 2 | 0;
  $9_1 = $1_1 + 2 | 0;
  block : {
   if (($6_1 | 0) > ($9_1 | 0)) {
    break block
   }
   $10_1 = ($2_1 | 0) < -2147483644;
   while (1) {
    $7_1 = $51($0_1, $6_1, $2_1);
    $8_1 = $7_1 & 255;
    if (!(!(1 << $8_1 & 138759041 ? $8_1 >>> 0 <= 27 : 0) & ($7_1 & 254) != 20)) {
     $54($0_1, $6_1, $2_1, $5_1)
    }
    if (!$10_1) {
     $7_1 = -4;
     while (1) {
      $8_1 = $2_1 + $7_1 | 0;
      if (($51($0_1, $6_1, $8_1) & 239) != 11) {
       $54($0_1, $6_1, $8_1, 0)
      }
      $7_1 = $7_1 + 1 | 0;
      if ($7_1) {
       continue
      }
      break;
     };
    }
    if (($6_1 | 0) >= ($9_1 | 0)) {
     break block
    }
    $6_1 = (($6_1 | 0) < ($9_1 | 0)) + $6_1 | 0;
    if (($9_1 | 0) >= ($6_1 | 0)) {
     continue
    }
    break;
   };
  }
  $5_1 = HEAP32[$0_1 + 200 >> 2];
  if (($5_1 | 0) == HEAP32[$0_1 + 192 >> 2]) {
   $38($0_1 + 192 | 0)
  }
  HEAP32[$0_1 + 200 >> 2] = $5_1 + 1;
  $0_1 = HEAP32[$0_1 + 196 >> 2] + Math_imul($5_1, 24) | 0;
  HEAP8[$0_1 + 20 | 0] = !$5_1;
  HEAPF32[$0_1 + 16 >> 2] = Math_fround($2_1 | 0) * Math_fround(32.0);
  HEAP32[$0_1 + 8 >> 2] = $5_1;
  HEAP32[$0_1 + 4 >> 2] = $4_1;
  HEAP32[$0_1 >> 2] = $3_1;
  HEAPF32[$0_1 + 12 >> 2] = Math_fround(Math_fround($1_1 | 0) * Math_fround(32.0)) + Math_fround(16.0);
 }
 
 function $68($0_1, $1_1, $2_1, $3_1, $4_1) {
  var $5_1 = Math_fround(0), $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = Math_fround(0);
  if (($3_1 | 0) > 0) {
   $10_1 = Math_fround($3_1 - 1 >>> 0);
   while (1) {
    $8_1 = $1_1 + $7_1 | 0;
    if (($3_1 | 0) != 1) {
     $5_1 = Math_fround($4_1 * $157(Math_fround(Math_fround(Math_fround($7_1 >>> 0) / $10_1) * Math_fround(3.1415927410125732))))
    } else {
     $5_1 = $4_1
    }
    $5_1 = $153($5_1);
    if (Math_fround(Math_abs($5_1)) < Math_fround(2147483648.0)) {
     $6_1 = ~~$5_1
    } else {
     $6_1 = -2147483648
    }
    $6_1 = $2_1 - $6_1 | 0;
    $9_1 = $51($0_1, $8_1, $6_1) & 255;
    block : {
     if ($9_1 >>> 0 > 27) {
      break block
     }
     if (!(1 << $9_1 & 138759041)) {
      break block
     }
     $61($0_1, 0, $8_1, $6_1, 0);
    }
    $7_1 = $7_1 + 1 | 0;
    if (($7_1 | 0) != ($3_1 | 0)) {
     continue
    }
    break;
   };
  }
 }
 
 function $69($0_1, $1_1, $2_1, $3_1, $4_1) {
  var $5_1 = 0, $6_1 = 0;
  $6_1 = HEAP32[$0_1 + 612 >> 2];
  HEAP32[$0_1 + 612 >> 2] = $6_1 + 1;
  $5_1 = HEAP32[$0_1 + 188 >> 2];
  if (($5_1 | 0) == HEAP32[$0_1 + 180 >> 2]) {
   $38($0_1 + 180 | 0)
  }
  HEAP32[$0_1 + 188 >> 2] = $5_1 + 1;
  $0_1 = HEAP32[$0_1 + 184 >> 2] + Math_imul($5_1, 24) | 0;
  HEAP8[$0_1 + 20 | 0] = 0;
  HEAP32[$0_1 + 8 >> 2] = $6_1;
  HEAP32[$0_1 + 4 >> 2] = $4_1;
  HEAP32[$0_1 >> 2] = $3_1;
  HEAPF32[$0_1 + 16 >> 2] = Math_fround(Math_fround($2_1 | 0) * Math_fround(32.0)) + Math_fround(16.0);
  HEAPF32[$0_1 + 12 >> 2] = Math_fround(Math_fround($1_1 | 0) * Math_fround(32.0)) + Math_fround(16.0);
 }
 
 function $70($0_1, $1_1, $2_1, $3_1, $4_1) {
  var $5_1 = 0, $6_1 = 0, $7_1 = 0;
  $5_1 = ($1_1 | 0) > ($2_1 | 0) ? $1_1 : $2_1;
  $1_1 = ($1_1 | 0) < ($2_1 | 0) ? $1_1 : $2_1;
  $7_1 = ($3_1 | 0) < -2147483645;
  while (1) {
   if (!$7_1) {
    $2_1 = -3;
    while (1) {
     $6_1 = $2_1 + $3_1 | 0;
     if (($51($0_1, $1_1, $6_1) & 255) != 3) {
      $54($0_1, $1_1, $6_1, 0)
     }
     $2_1 = $2_1 + 1 | 0;
     if ($2_1) {
      continue
     }
     break;
    };
   }
   if (!($51($0_1, $1_1, $3_1) & 255)) {
    $54($0_1, $1_1, $3_1, $4_1)
   }
   $2_1 = ($1_1 | 0) < ($5_1 | 0);
   if ($2_1) {
    $1_1 = $1_1 + $2_1 | 0;
    if (($5_1 | 0) >= ($1_1 | 0)) {
     continue
    }
   }
   break;
  };
 }
 
 function $71($0_1) {
  var $1_1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0;
  $1_1 = HEAP32[$0_1 + 4 >> 2];
  $2_1 = HEAP32[$0_1 >> 2];
  HEAP32[$0_1 >> 2] = 4;
  HEAP32[$0_1 + 4 >> 2] = 4;
  $3_1 = HEAP32[$0_1 + 16 >> 2];
  block1 : {
   block2 : {
    block : {
     if (($1_1 | 0) != ($2_1 | 0)) {
      if ($3_1) {
       break block
      }
      break block1;
     }
     if (!$3_1) {
      break block1
     }
     $2_1 = HEAP32[$0_1 + 12 >> 2];
     $0_1 = HEAP32[$0_1 + 8 >> 2];
     $1_1 = HEAP32[$0_1 + 8 >> 2];
     if (($2_1 | 0) == ($1_1 | 0)) {
      break block2
     }
     $4_1 = $3_1 << 2;
     if (!$4_1) {
      break block2
     }
     $5_1 = HEAP32[$0_1 + 4 >> 2];
     $159($5_1 + ($1_1 << 2) | 0, $5_1 + ($2_1 << 2) | 0, $4_1);
     break block2;
    }
    $2_1 = HEAP32[$0_1 + 12 >> 2];
    $0_1 = HEAP32[$0_1 + 8 >> 2];
    $1_1 = HEAP32[$0_1 + 8 >> 2];
    block3 : {
     if (($2_1 | 0) == ($1_1 | 0)) {
      break block3
     }
     $4_1 = $3_1 << 2;
     if (!$4_1) {
      break block3
     }
     $5_1 = HEAP32[$0_1 + 4 >> 2];
     $159($5_1 + ($1_1 << 2) | 0, $5_1 + ($2_1 << 2) | 0, $4_1);
    }
    HEAP32[$0_1 + 8 >> 2] = $1_1 + $3_1;
    return;
   }
   HEAP32[$0_1 + 8 >> 2] = $1_1 + $3_1;
  }
 }
 
 function $72($0_1) {
  var $1_1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0;
  $1_1 = HEAP32[$0_1 + 4 >> 2];
  $2_1 = HEAP32[$0_1 >> 2];
  HEAP32[$0_1 >> 2] = 4;
  HEAP32[$0_1 + 4 >> 2] = 4;
  $3_1 = HEAP32[$0_1 + 16 >> 2];
  block1 : {
   block2 : {
    block : {
     if (($1_1 | 0) != ($2_1 | 0)) {
      if ($3_1) {
       break block
      }
      break block1;
     }
     if (!$3_1) {
      break block1
     }
     $2_1 = HEAP32[$0_1 + 12 >> 2];
     $0_1 = HEAP32[$0_1 + 8 >> 2];
     $1_1 = HEAP32[$0_1 + 8 >> 2];
     if (($2_1 | 0) == ($1_1 | 0)) {
      break block2
     }
     $4_1 = Math_imul($3_1, 12);
     if (!$4_1) {
      break block2
     }
     $5_1 = HEAP32[$0_1 + 4 >> 2];
     $159($5_1 + Math_imul($1_1, 12) | 0, $5_1 + Math_imul($2_1, 12) | 0, $4_1);
     break block2;
    }
    $2_1 = HEAP32[$0_1 + 12 >> 2];
    $0_1 = HEAP32[$0_1 + 8 >> 2];
    $1_1 = HEAP32[$0_1 + 8 >> 2];
    block3 : {
     if (($2_1 | 0) == ($1_1 | 0)) {
      break block3
     }
     $4_1 = Math_imul($3_1, 12);
     if (!$4_1) {
      break block3
     }
     $5_1 = HEAP32[$0_1 + 4 >> 2];
     $159($5_1 + Math_imul($1_1, 12) | 0, $5_1 + Math_imul($2_1, 12) | 0, $4_1);
    }
    HEAP32[$0_1 + 8 >> 2] = $1_1 + $3_1;
    return;
   }
   HEAP32[$0_1 + 8 >> 2] = $1_1 + $3_1;
  }
 }
 
 function $73($0_1, $1_1, $2_1, $3_1) {
  var $4_1 = 0;
  if (($2_1 - $3_1 | 0) < ($2_1 | 0)) {
   $3_1 = 0 - $3_1 | 0;
   while (1) {
    $4_1 = $2_1 + $3_1 | 0;
    if (($51($0_1, $1_1, $4_1) & 255) == 11) {
     $54($0_1, $1_1, $4_1, 27)
    }
    $3_1 = $3_1 + 1 | 0;
    if ($3_1) {
     continue
    }
    break;
   };
  }
 }
 
 function $74($0_1, $1_1, $2_1, $3_1, $4_1) {
  var $5_1 = 0, $6_1 = 0, $7_1 = 0;
  $62($0_1, $1_1, $2_1, $3_1, 1, 23);
  $5_1 = 1;
  while (1) {
   $6_1 = (Math_imul($5_1, $5_1) | 0) / 3 | 0;
   $7_1 = $3_1 - ($6_1 << 1) | 0;
   if (($7_1 | 0) > 1) {
    $62($0_1, $1_1 + $6_1 | 0, $2_1 + $5_1 | 0, $7_1, 1, 10);
    $5_1 = $5_1 + 1 | 0;
    if (($5_1 | 0) != ($4_1 | 0)) {
     continue
    }
   }
   break;
  };
 }
 
 function $75($0_1, $1_1, $2_1, $3_1, $4_1) {
  var $5_1 = 0, $6_1 = 0;
  block1 : {
   block : {
    if ($1_1 >>> 0 > $2_1 >>> 0) {
     break block
    }
    $5_1 = Math_imul($3_1, 400);
    $6_1 = HEAP32[$0_1 + 112 >> 2];
    $0_1 = HEAP32[$0_1 + 116 >> 2];
    while (1) {
     $3_1 = $1_1 + $5_1 | 0;
     if ($3_1 >>> 0 >= $0_1 >>> 0) {
      break block1
     }
     HEAP8[$3_1 + $6_1 | 0] = $4_1;
     if ($1_1 >>> 0 >= $2_1 >>> 0) {
      break block
     }
     $1_1 = ($1_1 >>> 0 < $2_1 >>> 0) + $1_1 | 0;
     if ($2_1 >>> 0 >= $1_1 >>> 0) {
      continue
     }
     break;
    };
   }
   return;
  }
  $135($3_1, $0_1, 1056028);
  wasm2js_trap();
 }
 
 function $76($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0, $3_1 = 0;
  $2_1 = HEAP32[$1_1 + 8 >> 2];
  if (!($2_1 & 33554432)) {
   if (!($2_1 & 67108864)) {
    return $149($0_1, $1_1) | 0
   }
   $3_1 = global$0 - 16 | 0;
   global$0 = $3_1;
   $2_1 = HEAP32[$0_1 >> 2];
   $0_1 = 0;
   while (1) {
    HEAP8[($0_1 + $3_1 | 0) + 15 | 0] = HEAPU8[($2_1 & 15) + 1063610 | 0];
    $0_1 = $0_1 - 1 | 0;
    $2_1 = $2_1 >>> 4 | 0;
    if ($2_1) {
     continue
    }
    break;
   };
   $0_1 = $138($1_1, 1, 1063608, 2, ($0_1 + $3_1 | 0) + 16 | 0, 0 - $0_1 | 0);
   global$0 = $3_1 + 16 | 0;
   return $0_1 | 0;
  }
  $3_1 = global$0 - 16 | 0;
  global$0 = $3_1;
  $2_1 = HEAP32[$0_1 >> 2];
  $0_1 = 0;
  while (1) {
   HEAP8[($0_1 + $3_1 | 0) + 15 | 0] = HEAPU8[($2_1 & 15) + 1060349 | 0];
   $0_1 = $0_1 - 1 | 0;
   $2_1 = $2_1 >>> 4 | 0;
   if ($2_1) {
    continue
   }
   break;
  };
  $0_1 = $138($1_1, 1, 1063608, 2, ($0_1 + $3_1 | 0) + 16 | 0, 0 - $0_1 | 0);
  global$0 = $3_1 + 16 | 0;
  return $0_1 | 0;
 }
 
 function $77($0_1, $1_1, $2_1, $3_1, $4_1, $5_1) {
  var $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = Math_fround(0), $10_1 = Math_fround(0), $11_1 = Math_fround(0);
  block : {
   $6_1 = $2_1 - $5_1 | 0;
   $7_1 = $1_1 - 1 | 0;
   $8_1 = $3_1 + $5_1 | 0;
   $7_1 = $7_1 >>> 0 < $8_1 >>> 0 ? $7_1 : $8_1;
   if ($6_1 >>> 0 > $7_1 >>> 0) {
    break block
   }
   $10_1 = Math_fround($5_1 + 1 >>> 0);
   $11_1 = Math_fround($4_1 >>> 0);
   while (1) {
    block2 : {
     block3 : {
      block1 : {
       $5_1 = $2_1 >>> 0 > $6_1 >>> 0;
       if (!(!$5_1 & $3_1 >>> 0 >= $6_1 >>> 0)) {
        if ($1_1 >>> 0 <= $6_1 >>> 0) {
         break block1
        }
        $9_1 = Math_fround(Math_fround(($5_1 ? $2_1 - $6_1 | 0 : $6_1 - $3_1 | 0) >>> 0) / $10_1);
        $8_1 = ($6_1 << 2) + $0_1 | 0;
        $9_1 = $153(Math_fround(Math_fround(Math_fround(Math_fround(1.0) - $9_1) * $11_1) + Math_fround($9_1 * Math_fround(HEAP32[$8_1 >> 2]))));
        if (Math_fround(Math_abs($9_1)) < Math_fround(2147483648.0)) {
         $5_1 = ~~$9_1
        } else {
         $5_1 = -2147483648
        }
        HEAP32[$8_1 >> 2] = $5_1;
        break block2;
       }
       if ($1_1 >>> 0 > $6_1 >>> 0) {
        break block3
       }
       $135($6_1, $1_1, 1057632);
       wasm2js_trap();
      }
      $135($6_1, $1_1, 1057616);
      wasm2js_trap();
     }
     HEAP32[($6_1 << 2) + $0_1 >> 2] = $4_1;
    }
    if ($6_1 >>> 0 >= $7_1 >>> 0) {
     break block
    }
    $6_1 = ($6_1 >>> 0 < $7_1 >>> 0) + $6_1 | 0;
    if ($7_1 >>> 0 >= $6_1 >>> 0) {
     continue
    }
    break;
   };
  }
 }
 
 function $78($0_1) {
  $0_1 = $0_1 | 0;
  var $1_1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0, $14_1 = Math_fround(0), $15_1 = 0, $16_1 = Math_fround(0), $17_1 = 0, $18_1 = 0, $19_1 = 0, $20_1 = 0, $21_1 = 0, $22_1 = 0, $23_1 = 0, $24_1 = Math_fround(0), $25_1 = 0, $26_1 = Math_fround(0), $27_1 = 0, $28_1 = 0, $29_1 = 0, $30_1 = 0, $31_1 = 0, $32_1 = 0;
  $25_1 = global$0 - 1360 | 0;
  global$0 = $25_1;
  $30_1 = HEAP32[266008];
  HEAP32[266008] = $30_1 + 1;
  $13_1 = $25_1 + 16 | 0;
  $2_1 = global$0 - 1360 | 0;
  global$0 = $2_1;
  block63 : {
   block12 : {
    block13 : {
     block : {
      block1 : {
       block2 : {
        $23_1 = ($0_1 >>> 0) % 3 | 0;
        switch ($23_1 | 0) {
        case 0:
         break block;
        case 1:
         break block1;
        default:
         break block2;
        };
       }
       $56($2_1 + 680 | 0, 2, 352, 128);
       HEAP32[$2_1 + 1220 >> 2] = 52;
       HEAP32[$2_1 + 1352 >> 2] = 314159;
       $0_1 = $92(82, 1);
       if ($0_1) {
        $159($0_1, 1057712, 82);
        $10($2_1 + 992 | 0, 1, 1);
        HEAP32[$2_1 + 1e3 >> 2] = 82;
        HEAP32[$2_1 + 996 >> 2] = $0_1;
        HEAP32[$2_1 + 992 >> 2] = 82;
        $0_1 = 0;
        block3 : {
         block4 : {
          while (1) {
           $1_1 = HEAP32[$2_1 + 784 >> 2];
           if ($1_1 >>> 0 <= $0_1 >>> 0) {
            break block3
           }
           HEAP8[HEAP32[$2_1 + 780 >> 2] + $0_1 | 0] = 3;
           $1_1 = HEAP32[$2_1 + 784 >> 2];
           if ($1_1 >>> 0 <= $0_1 + 351 >>> 0) {
            break block4
           }
           HEAP8[(HEAP32[$2_1 + 780 >> 2] + $0_1 | 0) + 351 | 0] = 3;
           $0_1 = $0_1 + 352 | 0;
           if (($0_1 | 0) != 45056) {
            continue
           }
           break;
          };
          $0_1 = 44704;
          block5 : {
           while (1) {
            $1_1 = HEAP32[$2_1 + 784 >> 2];
            if ($1_1 >>> 0 <= $0_1 >>> 0) {
             break block5
            }
            HEAP8[HEAP32[$2_1 + 780 >> 2] + $0_1 | 0] = 3;
            $0_1 = $0_1 + 1 | 0;
            if (($0_1 | 0) != 45056) {
             continue
            }
            break;
           };
           $1_1 = 52;
           while (1) {
            $0_1 = 1;
            while (1) {
             $54($2_1 + 680 | 0, $0_1, $1_1, 11);
             $0_1 = $0_1 + 1 | 0;
             if (($0_1 | 0) != 351) {
              continue
             }
             break;
            };
            $1_1 = $1_1 + 1 | 0;
            if (($1_1 | 0) != 127) {
             continue
            }
            break;
           };
           $4_1 = 1;
           while (1) {
            $14_1 = Math_fround($4_1 >>> 0);
            $16_1 = $157(Math_fround($14_1 * Math_fround(.05000000074505806)));
            $14_1 = $158(Math_fround($14_1 * Math_fround(.12999999523162842)));
            $14_1 = Math_fround(Math_fround($14_1 + $14_1) + Math_fround(Math_fround($16_1 * Math_fround(4.0)) + Math_fround(112.0)));
            if ($4_1 - 118 >>> 0 < 55) {
             $16_1 = Math_fround(Math_fround($4_1 - 145 | 0) / Math_fround(27.0));
             $14_1 = Math_fround(Math_fround(124.0) - Math_fround(Math_fround($16_1 * $16_1) * Math_fround(Math_fround(124.0) - $14_1)));
            }
            $14_1 = $153($14_1);
            if (Math_fround(Math_abs($14_1)) < Math_fround(2147483648.0)) {
             $1_1 = ~~$14_1
            } else {
             $1_1 = -2147483648
            }
            if (($1_1 | 0) <= 126) {
             $0_1 = 0;
             while (1) {
              $54($2_1 + 680 | 0, $4_1, $0_1 + $1_1 | 0, $0_1 ? 2 : 23);
              $0_1 = $0_1 + 1 | 0;
              if (($1_1 + $0_1 | 0) != 127) {
               continue
              }
              break;
             };
            }
            $4_1 = $4_1 + 1 | 0;
            if (($4_1 | 0) != 351) {
             continue
            }
            break;
           };
           $1_1 = 44;
           while (1) {
            $0_1 = 1;
            while (1) {
             $54($2_1 + 680 | 0, $0_1, $1_1, 15);
             $0_1 = $0_1 + 1 | 0;
             if (($0_1 | 0) != 63) {
              continue
             }
             break;
            };
            $1_1 = $1_1 + 1 | 0;
            if (($1_1 | 0) != 48) {
             continue
            }
            break;
           };
           HEAP32[$2_1 + 28 >> 2] = 56;
           HEAP32[$2_1 + 20 >> 2] = 24;
           HEAP32[$2_1 + 24 >> 2] = 40;
           HEAP32[$2_1 + 12 >> 2] = 4;
           HEAP32[$2_1 + 16 >> 2] = 8;
           $10_1 = $2_1 + 16 | 0;
           $4_1 = 0;
           while (1) {
            $1_1 = 48;
            $6_1 = HEAP32[$10_1 + ($4_1 << 2) >> 2];
            $5_1 = ($6_1 | 0) > 2147483645;
            while (1) {
             if (!$5_1) {
              $0_1 = 0;
              while (1) {
               $54($2_1 + 680 | 0, $0_1 + $6_1 | 0, $1_1, 26);
               $0_1 = $0_1 + 1 | 0;
               if (($0_1 | 0) != 2) {
                continue
               }
               break;
              };
             }
             $1_1 = $1_1 + 1 | 0;
             if (($1_1 | 0) != 58) {
              continue
             }
             break;
            };
            $4_1 = $4_1 + 1 | 0;
            if (($4_1 | 0) != 4) {
             continue
            }
            break;
           };
           $0_1 = 68;
           while (1) {
            $54($2_1 + 680 | 0, $0_1, 40, 15);
            $0_1 = $0_1 + 1 | 0;
            if (($0_1 | 0) != 78) {
             continue
            }
            break;
           };
           $0_1 = 84;
           while (1) {
            $54($2_1 + 680 | 0, $0_1, 36, 15);
            $0_1 = $0_1 + 1 | 0;
            if (($0_1 | 0) != 92) {
             continue
            }
            break;
           };
           $1_1 = 42;
           while (1) {
            $0_1 = 96;
            while (1) {
             $54($2_1 + 680 | 0, $0_1, $1_1, 15);
             $0_1 = $0_1 + 1 | 0;
             if (($0_1 | 0) != 132) {
              continue
             }
             break;
            };
            $1_1 = $1_1 + 1 | 0;
            if (($1_1 | 0) != 45) {
             continue
            }
            break;
           };
           $1_1 = 45;
           while (1) {
            $0_1 = 104;
            while (1) {
             $54($2_1 + 680 | 0, $0_1, $1_1, 26);
             $0_1 = $0_1 + 1 | 0;
             if (($0_1 | 0) != 106) {
              continue
             }
             break;
            };
            $1_1 = $1_1 + 1 | 0;
            if (($1_1 | 0) != 57) {
             continue
            }
            break;
           };
           $1_1 = 45;
           while (1) {
            $0_1 = 122;
            while (1) {
             $54($2_1 + 680 | 0, $0_1, $1_1, 26);
             $0_1 = $0_1 + 1 | 0;
             if (($0_1 | 0) != 124) {
              continue
             }
             break;
            };
            $1_1 = $1_1 + 1 | 0;
            if (($1_1 | 0) != 57) {
             continue
            }
            break;
           };
           $0_1 = 136;
           while (1) {
            $54($2_1 + 680 | 0, $0_1, 38, 15);
            $0_1 = $0_1 + 1 | 0;
            if (($0_1 | 0) != 142) {
             continue
            }
            break;
           };
           $0_1 = 146;
           while (1) {
            $54($2_1 + 680 | 0, $0_1, 18, 15);
            $0_1 = $0_1 + 1 | 0;
            if (($0_1 | 0) != 202) {
             continue
            }
            break;
           };
           $0_1 = 19;
           while (1) {
            $54($2_1 + 680 | 0, 146, $0_1, 15);
            $0_1 = $0_1 + 1 | 0;
            if (($0_1 | 0) != 46) {
             continue
            }
            break;
           };
           $0_1 = 19;
           while (1) {
            $54($2_1 + 680 | 0, 201, $0_1, 15);
            $0_1 = $0_1 + 1 | 0;
            if (($0_1 | 0) != 39) {
             continue
            }
            break;
           };
           $1_1 = 46;
           $0_1 = 0;
           while (1) {
            $4_1 = $0_1;
            $0_1 = 146;
            while (1) {
             $54($2_1 + 680 | 0, $0_1, $1_1, 15);
             $0_1 = $0_1 + 1 | 0;
             if (($0_1 | 0) != 202) {
              continue
             }
             break;
            };
            $0_1 = 1;
            $1_1 = 47;
            if (!($4_1 & 1)) {
             continue
            }
            break;
           };
           $1_1 = 19;
           while (1) {
            $0_1 = 147;
            while (1) {
             $54($2_1 + 680 | 0, $0_1, $1_1, 0);
             $0_1 = $0_1 + 1 | 0;
             if (($0_1 | 0) != 201) {
              continue
             }
             break;
            };
            $1_1 = $1_1 + 1 | 0;
            if (($1_1 | 0) != 46) {
             continue
            }
            break;
           };
           $0_1 = 41;
           while (1) {
            $54($2_1 + 680 | 0, 146, $0_1, 0);
            $0_1 = $0_1 + 1 | 0;
            if (($0_1 | 0) != 46) {
             continue
            }
            break;
           };
           $0_1 = 39;
           while (1) {
            $54($2_1 + 680 | 0, 201, $0_1, 0);
            $0_1 = $0_1 + 1 | 0;
            if (($0_1 | 0) != 46) {
             continue
            }
            break;
           };
           $0_1 = 150;
           while (1) {
            $54($2_1 + 680 | 0, $0_1, 38, 15);
            $0_1 = $0_1 + 1 | 0;
            if (($0_1 | 0) != 170) {
             continue
            }
            break;
           };
           $0_1 = 176;
           while (1) {
            $54($2_1 + 680 | 0, $0_1, 34, 15);
            $0_1 = $0_1 + 1 | 0;
            if (($0_1 | 0) != 198) {
             continue
            }
            break;
           };
           $0_1 = 150;
           while (1) {
            $54($2_1 + 680 | 0, $0_1, 30, 15);
            $0_1 = $0_1 + 1 | 0;
            if (($0_1 | 0) != 174) {
             continue
            }
            break;
           };
           $0_1 = 178;
           while (1) {
            $54($2_1 + 680 | 0, $0_1, 26, 15);
            $0_1 = $0_1 + 1 | 0;
            if (($0_1 | 0) != 198) {
             continue
            }
            break;
           };
           $0_1 = 160;
           while (1) {
            $54($2_1 + 680 | 0, $0_1, 22, 26);
            $0_1 = $0_1 + 1 | 0;
            if (($0_1 | 0) != 166) {
             continue
            }
            break;
           };
           HEAP32[$2_1 + 44 >> 2] = 22;
           HEAP32[$2_1 + 48 >> 2] = 37;
           HEAP32[$2_1 + 36 >> 2] = 45;
           HEAP32[$2_1 + 40 >> 2] = 172;
           HEAP32[$2_1 + 28 >> 2] = 199;
           HEAP32[$2_1 + 32 >> 2] = 26;
           HEAP32[$2_1 + 20 >> 2] = 30;
           HEAP32[$2_1 + 24 >> 2] = 45;
           HEAP32[$2_1 + 12 >> 2] = 3;
           HEAP32[$2_1 + 16 >> 2] = 148;
           $5_1 = $2_1 + 16 | 0;
           $1_1 = 0;
           while (1) {
            $4_1 = $5_1 + Math_imul($1_1, 12) | 0;
            $0_1 = HEAP32[$4_1 + 4 >> 2];
            $10_1 = HEAP32[$4_1 + 8 >> 2];
            block6 : {
             if (($0_1 | 0) > ($10_1 | 0)) {
              break block6
             }
             $6_1 = HEAP32[$4_1 >> 2];
             while (1) {
              $4_1 = $2_1 + 680 | 0;
              if (!($51($4_1, $6_1, $0_1) & 255)) {
               $54($4_1, $6_1, $0_1, 8)
              }
              if (($0_1 | 0) >= ($10_1 | 0)) {
               break block6
              }
              $0_1 = (($0_1 | 0) < ($10_1 | 0)) + $0_1 | 0;
              if (($10_1 | 0) >= ($0_1 | 0)) {
               continue
              }
              break;
             };
            }
            $1_1 = $1_1 + 1 | 0;
            if (($1_1 | 0) != 3) {
             continue
            }
            break;
           };
           $0_1 = 186;
           while (1) {
            $54($2_1 + 680 | 0, $0_1, 13, 15);
            $0_1 = $0_1 + 1 | 0;
            if (($0_1 | 0) != 200) {
             continue
            }
            break;
           };
           $0_1 = 14;
           while (1) {
            $54($2_1 + 680 | 0, 186, $0_1, 15);
            $0_1 = $0_1 + 1 | 0;
            if (($0_1 | 0) != 18) {
             continue
            }
            break;
           };
           $0_1 = 14;
           while (1) {
            $54($2_1 + 680 | 0, 199, $0_1, 15);
            $0_1 = $0_1 + 1 | 0;
            if (($0_1 | 0) != 18) {
             continue
            }
            break;
           };
           $1_1 = 14;
           while (1) {
            $0_1 = 187;
            while (1) {
             $54($2_1 + 680 | 0, $0_1, $1_1, 0);
             $0_1 = $0_1 + 1 | 0;
             if (($0_1 | 0) != 199) {
              continue
             }
             break;
            };
            $1_1 = $1_1 + 1 | 0;
            if (($1_1 | 0) != 18) {
             continue
            }
            break;
           };
           $0_1 = 190;
           while (1) {
            $54($2_1 + 680 | 0, $0_1, 18, 21);
            $0_1 = $0_1 + 1 | 0;
            if (($0_1 | 0) != 193) {
             continue
            }
            break;
           };
           $11_1 = $2_1 + 956 | 0;
           $1_1 = HEAP32[$2_1 + 964 >> 2];
           if (($1_1 | 0) == HEAP32[$2_1 + 956 >> 2]) {
            $36($11_1)
           }
           $0_1 = 0;
           $4_1 = HEAP32[$2_1 + 960 >> 2] + Math_imul($1_1, 20) | 0;
           HEAP8[$4_1 + 16 | 0] = 0;
           HEAP32[$4_1 + 8 >> 2] = 1136656384;
           HEAP32[$4_1 + 12 >> 2] = 1124073472;
           HEAP32[$4_1 >> 2] = 1169883136;
           HEAP32[$4_1 + 4 >> 2] = 1138753536;
           HEAP32[$2_1 + 964 >> 2] = $1_1 + 1;
           $1_1 = 44;
           while (1) {
            $4_1 = $0_1;
            $0_1 = 150;
            while (1) {
             $54($2_1 + 680 | 0, $0_1, $1_1, 25);
             $0_1 = $0_1 + 1 | 0;
             if (($0_1 | 0) != 156) {
              continue
             }
             break;
            };
            $0_1 = 1;
            $1_1 = 45;
            if (!($4_1 & 1)) {
             continue
            }
            break;
           };
           $0_1 = 210;
           while (1) {
            $54($2_1 + 680 | 0, $0_1, 40, 15);
            $0_1 = $0_1 + 1 | 0;
            if (($0_1 | 0) != 220) {
             continue
            }
            break;
           };
           $0_1 = 226;
           while (1) {
            $54($2_1 + 680 | 0, $0_1, 44, 15);
            $0_1 = $0_1 + 1 | 0;
            if (($0_1 | 0) != 234) {
             continue
            }
            break;
           };
           $0_1 = 240;
           while (1) {
            $54($2_1 + 680 | 0, $0_1, 40, 15);
            $0_1 = $0_1 + 1 | 0;
            if (($0_1 | 0) != 250) {
             continue
            }
            break;
           };
           $0_1 = 256;
           while (1) {
            $54($2_1 + 680 | 0, $0_1, 36, 15);
            $0_1 = $0_1 + 1 | 0;
            if (($0_1 | 0) != 264) {
             continue
            }
            break;
           };
           $0_1 = 270;
           while (1) {
            $54($2_1 + 680 | 0, $0_1, 42, 15);
            $0_1 = $0_1 + 1 | 0;
            if (($0_1 | 0) != 282) {
             continue
            }
            break;
           };
           $1_1 = 44;
           while (1) {
            $0_1 = 290;
            while (1) {
             $54($2_1 + 680 | 0, $0_1, $1_1, 15);
             $0_1 = $0_1 + 1 | 0;
             if (($0_1 | 0) != 351) {
              continue
             }
             break;
            };
            $1_1 = $1_1 + 1 | 0;
            if (($1_1 | 0) != 48) {
             continue
            }
            break;
           };
           HEAP32[$2_1 + 28 >> 2] = 344;
           HEAP32[$2_1 + 20 >> 2] = 312;
           HEAP32[$2_1 + 24 >> 2] = 328;
           HEAP32[$2_1 + 12 >> 2] = 4;
           HEAP32[$2_1 + 16 >> 2] = 296;
           $10_1 = $2_1 + 16 | 0;
           $4_1 = 0;
           while (1) {
            $1_1 = 48;
            $6_1 = HEAP32[$10_1 + ($4_1 << 2) >> 2];
            $5_1 = ($6_1 | 0) > 2147483645;
            while (1) {
             if (!$5_1) {
              $0_1 = 0;
              while (1) {
               $54($2_1 + 680 | 0, $0_1 + $6_1 | 0, $1_1, 26);
               $0_1 = $0_1 + 1 | 0;
               if (($0_1 | 0) != 2) {
                continue
               }
               break;
              };
             }
             $1_1 = $1_1 + 1 | 0;
             if (($1_1 | 0) != 58) {
              continue
             }
             break;
            };
            $4_1 = $4_1 + 1 | 0;
            if (($4_1 | 0) != 4) {
             continue
            }
            break;
           };
           HEAP32[$2_1 + 28 >> 2] = 291;
           HEAP32[$2_1 + 20 >> 2] = 98;
           HEAP32[$2_1 + 24 >> 2] = 130;
           HEAP32[$2_1 + 12 >> 2] = 4;
           HEAP32[$2_1 + 16 >> 2] = 62;
           $6_1 = $2_1 + 16 | 0;
           $1_1 = 0;
           while (1) {
            $10_1 = HEAP32[$6_1 + ($1_1 << 2) >> 2];
            $0_1 = 44;
            while (1) {
             $5_1 = $2_1 + 680 | 0;
             $4_1 = $51($5_1, $10_1, $0_1) & 255;
             block7 : {
              if ($4_1 >>> 0 > 27) {
               break block7
              }
              if (!(1 << $4_1 & 138759041)) {
               break block7
              }
              $54($5_1, $10_1, $0_1, 8);
             }
             $0_1 = $0_1 + 1 | 0;
             if (($0_1 | 0) != 56) {
              continue
             }
             break;
            };
            $1_1 = $1_1 + 1 | 0;
            if (($1_1 | 0) != 4) {
             continue
            }
            break;
           };
           HEAP32[$2_1 + 60 >> 2] = 5;
           HEAP32[$2_1 + 52 >> 2] = 280;
           HEAP32[$2_1 + 56 >> 2] = 50;
           HEAP32[$2_1 + 44 >> 2] = 50;
           HEAP32[$2_1 + 48 >> 2] = 6;
           HEAP32[$2_1 + 36 >> 2] = 6;
           HEAP32[$2_1 + 40 >> 2] = 232;
           HEAP32[$2_1 + 28 >> 2] = 160;
           HEAP32[$2_1 + 32 >> 2] = 50;
           HEAP32[$2_1 + 20 >> 2] = 50;
           HEAP32[$2_1 + 24 >> 2] = 5;
           HEAP32[$2_1 + 12 >> 2] = 4;
           HEAP32[$2_1 + 16 >> 2] = 70;
           $0_1 = 0;
           while (1) {
            $1_1 = ($2_1 + 8 | 0) + $0_1 | 0;
            $62($2_1 + 680 | 0, HEAP32[$1_1 + 8 >> 2], HEAP32[$1_1 + 12 >> 2], HEAP32[$1_1 + 16 >> 2], 1, 15);
            $0_1 = $0_1 + 12 | 0;
            if (($0_1 | 0) != 48) {
             continue
            }
            break;
           };
           HEAP8[$2_1 + 204 | 0] = 0;
           HEAP32[$2_1 + 196 >> 2] = 316;
           HEAP32[$2_1 + 200 >> 2] = 20;
           HEAP8[$2_1 + 192 | 0] = 1;
           HEAP32[$2_1 + 184 >> 2] = 300;
           HEAP32[$2_1 + 188 >> 2] = 28;
           HEAP8[$2_1 + 180 | 0] = 0;
           HEAP32[$2_1 + 172 >> 2] = 284;
           HEAP32[$2_1 + 176 >> 2] = 22;
           HEAP8[$2_1 + 168 | 0] = 1;
           HEAP32[$2_1 + 160 >> 2] = 270;
           HEAP32[$2_1 + 164 >> 2] = 16;
           HEAP8[$2_1 + 156 | 0] = 0;
           HEAP32[$2_1 + 148 >> 2] = 256;
           HEAP32[$2_1 + 152 >> 2] = 10;
           HEAP8[$2_1 + 144 | 0] = 1;
           HEAP32[$2_1 + 136 >> 2] = 242;
           HEAP32[$2_1 + 140 >> 2] = 16;
           HEAP8[$2_1 + 132 | 0] = 0;
           HEAP32[$2_1 + 124 >> 2] = 228;
           HEAP32[$2_1 + 128 >> 2] = 22;
           HEAP8[$2_1 + 120 | 0] = 1;
           HEAP32[$2_1 + 112 >> 2] = 214;
           HEAP32[$2_1 + 116 >> 2] = 28;
           HEAP8[$2_1 + 108 | 0] = 0;
           HEAP32[$2_1 + 100 >> 2] = 138;
           HEAP32[$2_1 + 104 >> 2] = 16;
           HEAP8[$2_1 + 96 | 0] = 1;
           HEAP32[$2_1 + 88 >> 2] = 122;
           HEAP32[$2_1 + 92 >> 2] = 10;
           HEAP8[$2_1 + 84 | 0] = 0;
           HEAP32[$2_1 + 76 >> 2] = 106;
           HEAP32[$2_1 + 80 >> 2] = 14;
           HEAP8[$2_1 + 72 | 0] = 1;
           HEAP32[$2_1 + 64 >> 2] = 90;
           HEAP32[$2_1 + 68 >> 2] = 20;
           HEAP8[$2_1 + 60 | 0] = 0;
           HEAP32[$2_1 + 52 >> 2] = 74;
           HEAP32[$2_1 + 56 >> 2] = 14;
           HEAP8[$2_1 + 48 | 0] = 1;
           HEAP32[$2_1 + 40 >> 2] = 58;
           HEAP32[$2_1 + 44 >> 2] = 18;
           HEAP8[$2_1 + 36 | 0] = 0;
           HEAP32[$2_1 + 28 >> 2] = 44;
           HEAP32[$2_1 + 32 >> 2] = 24;
           HEAP8[$2_1 + 24 | 0] = 1;
           HEAP32[$2_1 + 16 >> 2] = 30;
           HEAP32[$2_1 + 20 >> 2] = 30;
           HEAP32[$2_1 + 8 >> 2] = 0;
           HEAP32[$2_1 + 12 >> 2] = 16;
           $0_1 = $2_1 + 16 | 0;
           $1_1 = 1;
           while (1) {
            block8 : {
             HEAP32[$2_1 + 8 >> 2] = $1_1;
             $4_1 = HEAPU8[$0_1 + 8 | 0];
             if (($4_1 | 0) == 2) {
              break block8
             }
             $62($2_1 + 680 | 0, HEAP32[$0_1 >> 2], HEAP32[$0_1 + 4 >> 2], 4, 2, $4_1 ^ 13);
             $0_1 = $0_1 + 12 | 0;
             $1_1 = $1_1 + 1 | 0;
             if (($1_1 | 0) != 17) {
              continue
             }
            }
            break;
           };
           $0_1 = 118;
           while (1) {
            $54($2_1 + 680 | 0, $0_1, 6, 15);
            $0_1 = $0_1 + 1 | 0;
            if (($0_1 | 0) != 130) {
             continue
            }
            break;
           };
           $0_1 = 226;
           while (1) {
            $54($2_1 + 680 | 0, $0_1, 5, 15);
            $0_1 = $0_1 + 1 | 0;
            if (($0_1 | 0) != 236) {
             continue
            }
            break;
           };
           $0_1 = 76;
           while (1) {
            $54($2_1 + 680 | 0, $0_1, 36, $0_1 & 1 ? 13 : 12);
            $0_1 = $0_1 + 1 | 0;
            if (($0_1 | 0) != 91) {
             continue
            }
            break;
           };
           HEAP32[$2_1 + 60 >> 2] = 30;
           HEAP32[$2_1 + 52 >> 2] = 300;
           HEAP32[$2_1 + 56 >> 2] = 64;
           HEAP32[$2_1 + 44 >> 2] = 66;
           HEAP32[$2_1 + 48 >> 2] = 24;
           HEAP32[$2_1 + 36 >> 2] = 26;
           HEAP32[$2_1 + 40 >> 2] = 180;
           HEAP32[$2_1 + 28 >> 2] = 60;
           HEAP32[$2_1 + 32 >> 2] = 70;
           HEAP32[$2_1 + 20 >> 2] = 62;
           HEAP32[$2_1 + 24 >> 2] = 22;
           HEAP32[$2_1 + 12 >> 2] = 4;
           HEAP32[$2_1 + 16 >> 2] = 14;
           $0_1 = 0;
           while (1) {
            $6_1 = $2_1 + 680 | 0;
            $1_1 = ($2_1 + 8 | 0) + $0_1 | 0;
            $5_1 = HEAP32[$1_1 + 8 >> 2];
            $4_1 = HEAP32[$1_1 + 12 >> 2];
            $1_1 = HEAP32[$1_1 + 16 >> 2];
            $62($6_1, $5_1, $4_1, $1_1, 3, 17);
            $62($6_1, $5_1 + 3 | 0, $4_1 + 3 | 0, $1_1 - 6 | 0, 2, 17);
            $0_1 = $0_1 + 12 | 0;
            if (($0_1 | 0) != 48) {
             continue
            }
            break;
           };
           $1_1 = 92;
           while (1) {
            $0_1 = 318;
            while (1) {
             $54($2_1 + 680 | 0, $0_1, $1_1, 17);
             $0_1 = $0_1 + 1 | 0;
             if (($0_1 | 0) != 342) {
              continue
             }
             break;
            };
            $1_1 = $1_1 + 1 | 0;
            if (($1_1 | 0) != 104) {
             continue
            }
            break;
           };
           $1_1 = 94;
           while (1) {
            $0_1 = 320;
            while (1) {
             $54($2_1 + 680 | 0, $0_1, $1_1, 11);
             $0_1 = $0_1 + 1 | 0;
             if (($0_1 | 0) != 340) {
              continue
             }
             break;
            };
            $1_1 = $1_1 + 1 | 0;
            if (($1_1 | 0) != 102) {
             continue
            }
            break;
           };
           $1_1 = 97;
           while (1) {
            $0_1 = 318;
            while (1) {
             $54($2_1 + 680 | 0, $0_1, $1_1, 21);
             $0_1 = $0_1 + 1 | 0;
             if (($0_1 | 0) != 320) {
              continue
             }
             break;
            };
            $1_1 = $1_1 + 1 | 0;
            if (($1_1 | 0) != 100) {
             continue
            }
            break;
           };
           $0_1 = HEAP32[$2_1 + 964 >> 2];
           if (($0_1 | 0) == HEAP32[$2_1 + 956 >> 2]) {
            $36($11_1)
           }
           $1_1 = HEAP32[$2_1 + 960 >> 2] + Math_imul($0_1, 20) | 0;
           HEAP8[$1_1 + 16 | 0] = 0;
           HEAP32[$1_1 + 8 >> 2] = 1142947840;
           HEAP32[$1_1 + 12 >> 2] = 1132462080;
           HEAP32[$1_1 >> 2] = 1176502272;
           HEAP32[$1_1 + 4 >> 2] = 1161560064;
           HEAP32[$2_1 + 964 >> 2] = $0_1 + 1;
           $0_1 = 226;
           while (1) {
            $54($2_1 + 680 | 0, $0_1, 92, 15);
            $0_1 = $0_1 + 1 | 0;
            if (($0_1 | 0) != 270) {
             continue
            }
            break;
           };
           $0_1 = 93;
           while (1) {
            $54($2_1 + 680 | 0, 226, $0_1, 15);
            $0_1 = $0_1 + 1 | 0;
            if (($0_1 | 0) != 107) {
             continue
            }
            break;
           };
           $0_1 = 93;
           while (1) {
            $54($2_1 + 680 | 0, 269, $0_1, 15);
            $0_1 = $0_1 + 1 | 0;
            if (($0_1 | 0) != 107) {
             continue
            }
            break;
           };
           $1_1 = 107;
           $0_1 = 0;
           while (1) {
            $4_1 = $0_1;
            $0_1 = 226;
            while (1) {
             $54($2_1 + 680 | 0, $0_1, $1_1, 15);
             $0_1 = $0_1 + 1 | 0;
             if (($0_1 | 0) != 270) {
              continue
             }
             break;
            };
            $0_1 = 1;
            $1_1 = 108;
            if (!($4_1 & 1)) {
             continue
            }
            break;
           };
           $1_1 = 93;
           while (1) {
            $0_1 = 227;
            while (1) {
             $54($2_1 + 680 | 0, $0_1, $1_1, 0);
             $0_1 = $0_1 + 1 | 0;
             if (($0_1 | 0) != 269) {
              continue
             }
             break;
            };
            $1_1 = $1_1 + 1 | 0;
            if (($1_1 | 0) != 107) {
             continue
            }
            break;
           };
           $0_1 = 101;
           while (1) {
            $54($2_1 + 680 | 0, 226, $0_1, 11);
            $0_1 = $0_1 + 1 | 0;
            if (($0_1 | 0) != 107) {
             continue
            }
            break;
           };
           $1_1 = 101;
           while (1) {
            $0_1 = 227;
            while (1) {
             $54($2_1 + 680 | 0, $0_1, $1_1, 11);
             $0_1 = $0_1 + 1 | 0;
             if (($0_1 | 0) != 231) {
              continue
             }
             break;
            };
            $1_1 = $1_1 + 1 | 0;
            if (($1_1 | 0) != 107) {
             continue
            }
            break;
           };
           $4_1 = 233;
           $1_1 = 232;
           while (1) {
            $0_1 = 0;
            while (1) {
             $54($2_1 + 680 | 0, $0_1 + $1_1 | 0, 92, 25);
             $0_1 = $0_1 + 1 | 0;
             if (($0_1 | 0) != 3) {
              continue
             }
             break;
            };
            $1_1 = $1_1 + 6 | 0;
            $0_1 = $4_1 >>> 0 < 261;
            $4_1 = $4_1 + 6 | 0;
            if ($0_1) {
             continue
            }
            break;
           };
           $0_1 = 236;
           while (1) {
            $54($2_1 + 680 | 0, $0_1, 101, 15);
            $0_1 = $0_1 + 1 | 0;
            if (($0_1 | 0) != 246) {
             continue
            }
            break;
           };
           $0_1 = 252;
           while (1) {
            $54($2_1 + 680 | 0, $0_1, 97, 15);
            $0_1 = $0_1 + 1 | 0;
            if (($0_1 | 0) != 264) {
             continue
            }
            break;
           };
           $0_1 = HEAP32[$2_1 + 964 >> 2];
           if (($0_1 | 0) == HEAP32[$2_1 + 956 >> 2]) {
            $36($11_1)
           }
           $1_1 = HEAP32[$2_1 + 960 >> 2] + Math_imul($0_1, 20) | 0;
           HEAP8[$1_1 + 16 | 0] = 0;
           HEAP32[$1_1 + 8 >> 2] = 1150812160;
           HEAP32[$1_1 + 12 >> 2] = 1138753536;
           HEAP32[$1_1 >> 2] = 1172766720;
           HEAP32[$1_1 + 4 >> 2] = 1161428992;
           HEAP32[$2_1 + 964 >> 2] = $0_1 + 1;
           $1_1 = 70;
           while (1) {
            $0_1 = 116;
            while (1) {
             $54($2_1 + 680 | 0, $0_1, $1_1, 2);
             $0_1 = $0_1 + 1 | 0;
             if (($0_1 | 0) != 119) {
              continue
             }
             break;
            };
            $1_1 = $1_1 + 1 | 0;
            if (($1_1 | 0) != 110) {
             continue
            }
            break;
           };
           $1_1 = 70;
           while (1) {
            $0_1 = 172;
            while (1) {
             $54($2_1 + 680 | 0, $0_1, $1_1, 2);
             $0_1 = $0_1 + 1 | 0;
             if (($0_1 | 0) != 175) {
              continue
             }
             break;
            };
            $1_1 = $1_1 + 1 | 0;
            if (($1_1 | 0) != 110) {
             continue
            }
            break;
           };
           $1_1 = 70;
           $0_1 = 0;
           while (1) {
            $4_1 = $0_1;
            $0_1 = 112;
            while (1) {
             $54($2_1 + 680 | 0, $0_1, $1_1, 17);
             $0_1 = $0_1 + 1 | 0;
             if (($0_1 | 0) != 119) {
              continue
             }
             break;
            };
            $0_1 = 1;
            $1_1 = 71;
            if (!($4_1 & 1)) {
             continue
            }
            break;
           };
           $1_1 = 70;
           $0_1 = 0;
           while (1) {
            $4_1 = $0_1;
            $0_1 = 172;
            while (1) {
             $54($2_1 + 680 | 0, $0_1, $1_1, 17);
             $0_1 = $0_1 + 1 | 0;
             if (($0_1 | 0) != 179) {
              continue
             }
             break;
            };
            $0_1 = 1;
            $1_1 = 71;
            if (!($4_1 & 1)) {
             continue
            }
            break;
           };
           $0_1 = 5;
           while (1) {
            $1_1 = $2_1 + 680 | 0;
            $0_1 = $0_1 + 3 | 0;
            $73($1_1, $0_1, $52($1_1, $0_1, 90), ((($0_1 & 255) >>> 0) % 7 | 0) + 6 | 0);
            if ($0_1 >>> 0 < 107) {
             continue
            }
            break;
           };
           $0_1 = 277;
           while (1) {
            $1_1 = $2_1 + 680 | 0;
            $0_1 = $0_1 + 3 | 0;
            $73($1_1, $0_1, $52($1_1, $0_1, 90), ((($0_1 & 65535) >>> 0) % 9 | 0) + 5 | 0);
            if ($0_1 >>> 0 < 343) {
             continue
            }
            break;
           };
           HEAP32[$2_1 + 80 >> 2] = 54;
           HEAP32[$2_1 + 84 >> 2] = 40;
           HEAP32[$2_1 + 72 >> 2] = 56;
           HEAP32[$2_1 + 76 >> 2] = 330;
           HEAP32[$2_1 + 64 >> 2] = 276;
           HEAP32[$2_1 + 68 >> 2] = 54;
           HEAP32[$2_1 + 56 >> 2] = 54;
           HEAP32[$2_1 + 60 >> 2] = 58;
           HEAP32[$2_1 + 48 >> 2] = 66;
           HEAP32[$2_1 + 52 >> 2] = 200;
           HEAP32[$2_1 + 40 >> 2] = 144;
           HEAP32[$2_1 + 44 >> 2] = 56;
           HEAP32[$2_1 + 32 >> 2] = 54;
           HEAP32[$2_1 + 36 >> 2] = 58;
           HEAP32[$2_1 + 24 >> 2] = 56;
           HEAP32[$2_1 + 28 >> 2] = 90;
           HEAP32[$2_1 + 16 >> 2] = 30;
           HEAP32[$2_1 + 20 >> 2] = 54;
           HEAP32[$2_1 + 8 >> 2] = 0;
           HEAP32[$2_1 + 12 >> 2] = 6;
           $0_1 = 0;
           while (1) {
            $1_1 = ($2_1 + 8 | 0) + $0_1 | 0;
            $5_1 = HEAP32[$1_1 + 8 >> 2];
            $4_1 = HEAP32[$1_1 + 12 >> 2];
            $1_1 = HEAP32[$1_1 + 16 >> 2];
            $10_1 = $2_1 + 680 | 0;
            $6_1 = HEAP32[$10_1 + 224 >> 2];
            if (($6_1 | 0) == HEAP32[$10_1 + 216 >> 2]) {
             $38($10_1 + 216 | 0)
            }
            HEAP32[$10_1 + 224 >> 2] = $6_1 + 1;
            $6_1 = HEAP32[$10_1 + 220 >> 2] + Math_imul($6_1, 24) | 0;
            HEAP8[$6_1 + 20 | 0] = 1;
            HEAPF32[$6_1 + 16 >> 2] = .44999998807907104;
            HEAPF32[$6_1 + 12 >> 2] = Math_fround($1_1 | 0) * Math_fround(32.0);
            HEAPF32[$6_1 + 8 >> 2] = 96;
            HEAPF32[$6_1 + 4 >> 2] = Math_fround($4_1 | 0) * Math_fround(32.0);
            HEAPF32[$6_1 >> 2] = Math_fround($5_1 | 0) * Math_fround(32.0);
            $0_1 = $0_1 + 12 | 0;
            if (($0_1 | 0) != 72) {
             continue
            }
            break;
           };
           $1_1 = 0;
           $0_1 = 0;
           block11 : {
            block10 : {
             block9 : {
              while (1) {
               $4_1 = HEAP32[$2_1 + 832 >> 2];
               if ($4_1 >>> 0 <= $0_1 >>> 0) {
                break block9
               }
               HEAP16[HEAP32[$2_1 + 828 >> 2] + $1_1 >> 1] = 52;
               $1_1 = $1_1 + 2 | 0;
               $0_1 = $0_1 + 1 | 0;
               if (($0_1 | 0) != 352) {
                continue
               }
               break;
              };
              $0_1 = 147;
              $1_1 = 294;
              while (1) {
               $4_1 = HEAP32[$2_1 + 832 >> 2];
               if ($4_1 >>> 0 <= $0_1 >>> 0) {
                break block10
               }
               HEAP16[HEAP32[$2_1 + 828 >> 2] + $1_1 >> 1] = 18;
               $1_1 = $1_1 + 2 | 0;
               $0_1 = $0_1 + 1 | 0;
               if (($0_1 | 0) != 201) {
                continue
               }
               break;
              };
              $0_1 = 187;
              $1_1 = 374;
              while (1) {
               $4_1 = HEAP32[$2_1 + 832 >> 2];
               if ($4_1 >>> 0 <= $0_1 >>> 0) {
                break block11
               }
               HEAP16[HEAP32[$2_1 + 828 >> 2] + $1_1 >> 1] = 13;
               $1_1 = $1_1 + 2 | 0;
               $0_1 = $0_1 + 1 | 0;
               if (($0_1 | 0) != 199) {
                continue
               }
               break;
              };
              $0_1 = $2_1 + 680 | 0;
              $67($0_1, 12, 44, 1057794, 12, 15);
              $67($0_1, 114, 42, 1057806, 18, 15);
              $67($0_1, 160, 38, 1057824, 8, 15);
              $67($0_1, 330, 44, 1057832, 15, 15);
              $67($0_1, 26, 62, 1057847, 13, 17);
              $67($0_1, 258, 97, 1057860, 19, 15);
              $67($0_1, 124, 6, 1057879, 18, 15);
              if (HEAPU32[$2_1 + 880 >> 2] >= 2) {
               $0_1 = HEAP32[$2_1 + 876 >> 2];
               $1_1 = HEAP32[$0_1 + 36 >> 2];
               $0_1 = HEAP32[$0_1 + 40 >> 2];
               HEAP32[$2_1 + 1236 >> 2] = $1_1;
               HEAP32[$2_1 + 1240 >> 2] = $0_1;
              }
              HEAP32[$2_1 + 744 >> 2] = 16842753;
              HEAP32[$2_1 + 748 >> 2] = 2;
              HEAP32[$2_1 + 736 >> 2] = 1164128256;
              HEAP32[$2_1 + 740 >> 2] = 1151123456;
              HEAP32[$2_1 + 728 >> 2] = 0;
              HEAP32[$2_1 + 732 >> 2] = 0;
              HEAP32[$2_1 + 720 >> 2] = 16;
              HEAP32[$2_1 + 724 >> 2] = 16;
              HEAP32[$2_1 + 712 >> 2] = 1070386381;
              HEAP32[$2_1 + 716 >> 2] = 0;
              HEAP32[$2_1 + 704 >> 2] = 1114112e3;
              HEAP32[$2_1 + 708 >> 2] = 1114112e3;
              HEAP32[$2_1 + 696 >> 2] = 1164128256;
              HEAP32[$2_1 + 700 >> 2] = 1151123456;
              HEAP32[$2_1 + 692 >> 2] = 17;
              HEAP32[$2_1 + 688 >> 2] = 1057897;
              $0_1 = $2_1 + 680 | 0;
              $57($0_1, 4, 1058176, 11, 22, 44, 1058136, 5, 4, 0);
              $57($0_1, 2, 1058276, 16, 34, 44, 1058228, 1, 1058236, 5);
              $57($0_1, 1, 1058444, 6, 46, 44, 1058420, 3, 4, 0);
              $57($0_1, 4, 1058564, 6, 340, 44, 1058548, 2, 4, 0);
              $1_1 = $2_1 + 968 | 0;
              $4_1 = HEAP32[$2_1 + 976 >> 2];
              if (($4_1 | 0) == HEAP32[$2_1 + 968 >> 2]) {
               $17($1_1)
              }
              $0_1 = HEAP32[$2_1 + 972 >> 2] + Math_imul($4_1, 12) | 0;
              HEAP8[$0_1 + 8 | 0] = 3;
              HEAP32[$0_1 >> 2] = 1129316352;
              HEAP32[$0_1 + 4 >> 2] = 1152385024;
              $0_1 = $4_1 + 1 | 0;
              HEAP32[$2_1 + 976 >> 2] = $0_1;
              if (($0_1 | 0) == HEAP32[$2_1 + 968 >> 2]) {
               $17($1_1)
              }
              $0_1 = HEAP32[$2_1 + 972 >> 2] + Math_imul($0_1, 12) | 0;
              HEAP8[$0_1 + 8 | 0] = 1;
              HEAP32[$0_1 >> 2] = 1141112832;
              HEAP32[$0_1 + 4 >> 2] = 1152385024;
              $0_1 = $4_1 + 2 | 0;
              HEAP32[$2_1 + 976 >> 2] = $0_1;
              if (($0_1 | 0) == HEAP32[$2_1 + 968 >> 2]) {
               $17($1_1)
              }
              $0_1 = HEAP32[$2_1 + 972 >> 2] + Math_imul($0_1, 12) | 0;
              HEAP8[$0_1 + 8 | 0] = 19;
              HEAP32[$0_1 >> 2] = 1147404288;
              HEAP32[$0_1 + 4 >> 2] = 1152385024;
              $0_1 = $4_1 + 3 | 0;
              HEAP32[$2_1 + 976 >> 2] = $0_1;
              if (($0_1 | 0) == HEAP32[$2_1 + 968 >> 2]) {
               $17($1_1)
              }
              $0_1 = HEAP32[$2_1 + 972 >> 2] + Math_imul($0_1, 12) | 0;
              HEAP8[$0_1 + 8 | 0] = 16;
              HEAP32[$0_1 >> 2] = 1150418944;
              HEAP32[$0_1 + 4 >> 2] = 1152385024;
              $0_1 = $4_1 + 4 | 0;
              HEAP32[$2_1 + 976 >> 2] = $0_1;
              if (($0_1 | 0) == HEAP32[$2_1 + 968 >> 2]) {
               $17($1_1)
              }
              $0_1 = HEAP32[$2_1 + 972 >> 2] + Math_imul($0_1, 12) | 0;
              HEAP8[$0_1 + 8 | 0] = 9;
              HEAP32[$0_1 >> 2] = 1154613248;
              HEAP32[$0_1 + 4 >> 2] = 1152385024;
              $0_1 = $4_1 + 5 | 0;
              HEAP32[$2_1 + 976 >> 2] = $0_1;
              if (($0_1 | 0) == HEAP32[$2_1 + 968 >> 2]) {
               $17($1_1)
              }
              $0_1 = HEAP32[$2_1 + 972 >> 2] + Math_imul($0_1, 12) | 0;
              HEAP8[$0_1 + 8 | 0] = 5;
              HEAP32[$0_1 >> 2] = 1156186112;
              HEAP32[$0_1 + 4 >> 2] = 1152385024;
              $0_1 = $4_1 + 6 | 0;
              HEAP32[$2_1 + 976 >> 2] = $0_1;
              if (($0_1 | 0) == HEAP32[$2_1 + 968 >> 2]) {
               $17($1_1)
              }
              $0_1 = HEAP32[$2_1 + 972 >> 2] + Math_imul($0_1, 12) | 0;
              HEAP8[$0_1 + 8 | 0] = 6;
              HEAP32[$0_1 >> 2] = 1156710400;
              HEAP32[$0_1 + 4 >> 2] = 1152385024;
              $0_1 = $4_1 + 7 | 0;
              HEAP32[$2_1 + 976 >> 2] = $0_1;
              if (($0_1 | 0) == HEAP32[$2_1 + 968 >> 2]) {
               $17($1_1)
              }
              $0_1 = HEAP32[$2_1 + 972 >> 2] + Math_imul($0_1, 12) | 0;
              HEAP8[$0_1 + 8 | 0] = 10;
              HEAP32[$0_1 >> 2] = 1167884288;
              HEAP32[$0_1 + 4 >> 2] = 1141899264;
              $0_1 = $4_1 + 8 | 0;
              HEAP32[$2_1 + 976 >> 2] = $0_1;
              if (($0_1 | 0) == HEAP32[$2_1 + 968 >> 2]) {
               $17($1_1)
              }
              $0_1 = HEAP32[$2_1 + 972 >> 2] + Math_imul($0_1, 12) | 0;
              HEAP8[$0_1 + 8 | 0] = 10;
              HEAP32[$0_1 >> 2] = 1170243584;
              HEAP32[$0_1 + 4 >> 2] = 1141899264;
              $0_1 = $4_1 + 9 | 0;
              HEAP32[$2_1 + 976 >> 2] = $0_1;
              if (($0_1 | 0) == HEAP32[$2_1 + 968 >> 2]) {
               $17($1_1)
              }
              $0_1 = HEAP32[$2_1 + 972 >> 2] + Math_imul($0_1, 12) | 0;
              HEAP8[$0_1 + 8 | 0] = 17;
              HEAP32[$0_1 >> 2] = 1162412032;
              HEAP32[$0_1 + 4 >> 2] = 1151860736;
              $0_1 = $4_1 + 10 | 0;
              HEAP32[$2_1 + 976 >> 2] = $0_1;
              if (($0_1 | 0) == HEAP32[$2_1 + 968 >> 2]) {
               $17($1_1)
              }
              $0_1 = HEAP32[$2_1 + 972 >> 2] + Math_imul($0_1, 12) | 0;
              HEAP8[$0_1 + 8 | 0] = 17;
              HEAP32[$0_1 >> 2] = 1166049280;
              HEAP32[$0_1 + 4 >> 2] = 1151860736;
              $0_1 = $4_1 + 11 | 0;
              HEAP32[$2_1 + 976 >> 2] = $0_1;
              if (($0_1 | 0) == HEAP32[$2_1 + 968 >> 2]) {
               $17($1_1)
              }
              $0_1 = HEAP32[$2_1 + 972 >> 2] + Math_imul($0_1, 12) | 0;
              HEAP8[$0_1 + 8 | 0] = 9;
              HEAP32[$0_1 >> 2] = 1175863296;
              HEAP32[$0_1 + 4 >> 2] = 1152385024;
              $0_1 = $4_1 + 12 | 0;
              HEAP32[$2_1 + 976 >> 2] = $0_1;
              if (($0_1 | 0) == HEAP32[$2_1 + 968 >> 2]) {
               $17($1_1)
              }
              $0_1 = HEAP32[$2_1 + 972 >> 2] + Math_imul($0_1, 12) | 0;
              HEAP8[$0_1 + 8 | 0] = 0;
              HEAP32[$0_1 >> 2] = 1176453120;
              HEAP32[$0_1 + 4 >> 2] = 1152385024;
              $0_1 = $4_1 + 13 | 0;
              HEAP32[$2_1 + 976 >> 2] = $0_1;
              if (($0_1 | 0) == HEAP32[$2_1 + 968 >> 2]) {
               $17($1_1)
              }
              $0_1 = HEAP32[$2_1 + 972 >> 2] + Math_imul($0_1, 12) | 0;
              HEAP8[$0_1 + 8 | 0] = 11;
              HEAP32[$0_1 >> 2] = 1177370624;
              HEAP32[$0_1 + 4 >> 2] = 1152385024;
              $0_1 = $4_1 + 14 | 0;
              HEAP32[$2_1 + 976 >> 2] = $0_1;
              if (($0_1 | 0) == HEAP32[$2_1 + 968 >> 2]) {
               $17($1_1)
              }
              $0_1 = HEAP32[$2_1 + 972 >> 2] + Math_imul($0_1, 12) | 0;
              HEAP8[$0_1 + 8 | 0] = 5;
              HEAP32[$0_1 >> 2] = 1176059904;
              HEAP32[$0_1 + 4 >> 2] = 1152385024;
              $0_1 = $4_1 + 15 | 0;
              HEAP32[$2_1 + 976 >> 2] = $0_1;
              if (($0_1 | 0) == HEAP32[$2_1 + 968 >> 2]) {
               $17($1_1)
              }
              $0_1 = HEAP32[$2_1 + 972 >> 2] + Math_imul($0_1, 12) | 0;
              HEAP8[$0_1 + 8 | 0] = 18;
              HEAP32[$0_1 >> 2] = 1177042944;
              HEAP32[$0_1 + 4 >> 2] = 1152385024;
              HEAP32[$2_1 + 976 >> 2] = $4_1 + 16;
              $1_1 = $2_1 + 680 | 0;
              $65($1_1, 1058636, 16, 48, 44, 1058572, 8, 34);
              $65($1_1, 1058716, 17, 308, 44, 1058652, 8, 34);
              $69($1_1, 76, 11, 1058733, 10);
              $69($1_1, 124, 4, 1058743, 18);
              $69($1_1, 190, 23, 1058761, 23);
              $69($1_1, 72, 77, 1058784, 25);
              $69($1_1, 248, 104, 1058809, 19);
              $69($1_1, 145, 121, 1058828, 23);
              $0_1 = 0;
              $61($1_1, 11, 86, 34, 0);
              $61($1_1, 10, 22, 60, 0);
              $61($1_1, 4, 231, 3, 0);
              $61($1_1, 4, 330, 99, 0);
              $61($1_1, 4, 160, 110, 0);
              $63($1_1, 196, 18, 1, $2_1, 1);
              $63($1_1, 122, 6, 0, 20, 0);
              $63($1_1, 84, 70, 0, 15, 0);
              $63($1_1, 262, 97, 1, $2_1, 0);
              $63($1_1, 138, 123, 0, 30, 0);
              $63($1_1, 338, 102, 0, 18, 1);
              $63($1_1, 320, 44, 0, 12, 0);
              $63($1_1, 192, 46, 0, 10, 0);
              $60($1_1, 66, 38, 6, 2, 0);
              $68($1_1, 78, 34, 10, Math_fround(3.0));
              $60($1_1, 100, 40, 14, 2, 0);
              $60($1_1, 152, 36, 8, 2, 0);
              $60($1_1, 178, 32, 10, 2, 0);
              $60($1_1, 152, 28, 10, 2, 0);
              $68($1_1, 204, 38, 12, Math_fround(4.0));
              $68($1_1, 236, 38, 14, Math_fround(4.0));
              $68($1_1, 262, 34, 14, Math_fround(4.0));
              $60($1_1, 34, 28, 6, 4, -2);
              $60($1_1, 218, 26, 6, 4, -2);
              $60($1_1, 16, 70, 8, 3, 1);
              $60($1_1, 130, 80, 10, 0, 4);
              $60($1_1, 160, 80, 10, 0, 4);
              $60($1_1, 232, 98, 10, 3, 0);
              $60($1_1, 290, 72, 8, 3, 2);
              $61($1_1, 1, 124, 12, 0);
              $61($1_1, 1, 258, 8, 0);
              $61($1_1, 1, 170, 24, 0);
              $61($1_1, 1, 150, 118, 0);
              $61($1_1, 1, 328, 98, 0);
              $61($1_1, 1, 240, 95, 0);
              HEAP32[$2_1 + 56 >> 2] = 64;
              HEAP32[$2_1 + 60 >> 2] = 69;
              HEAP32[$2_1 + 48 >> 2] = 244;
              HEAP32[$2_1 + 52 >> 2] = 100;
              HEAP32[$2_1 + 40 >> 2] = 310;
              HEAP32[$2_1 + 44 >> 2] = 43;
              HEAP32[$2_1 + 32 >> 2] = 180;
              HEAP32[$2_1 + 36 >> 2] = 33;
              HEAP32[$2_1 + 24 >> 2] = 110;
              HEAP32[$2_1 + 28 >> 2] = 41;
              HEAP32[$2_1 + 16 >> 2] = 18;
              HEAP32[$2_1 + 20 >> 2] = 43;
              while (1) {
               $1_1 = ($2_1 + 8 | 0) + $0_1 | 0;
               $61($2_1 + 680 | 0, 2, HEAP32[$1_1 + 8 >> 2], HEAP32[$1_1 + 12 >> 2], 420);
               $0_1 = $0_1 + 8 | 0;
               if (($0_1 | 0) != 48) {
                continue
               }
               break;
              };
              HEAP32[$2_1 + 64 >> 2] = 244;
              HEAP32[$2_1 + 68 >> 2] = 40;
              HEAP32[$2_1 + 56 >> 2] = 324;
              HEAP32[$2_1 + 60 >> 2] = 44;
              HEAP32[$2_1 + 48 >> 2] = 300;
              HEAP32[$2_1 + 52 >> 2] = 44;
              HEAP32[$2_1 + 40 >> 2] = 188;
              HEAP32[$2_1 + 44 >> 2] = 34;
              HEAP32[$2_1 + 32 >> 2] = 160;
              HEAP32[$2_1 + 36 >> 2] = 46;
              HEAP32[$2_1 + 24 >> 2] = 110;
              HEAP32[$2_1 + 28 >> 2] = 42;
              HEAP32[$2_1 + 16 >> 2] = 50;
              HEAP32[$2_1 + 20 >> 2] = 44;
              $0_1 = 0;
              while (1) {
               $1_1 = ($2_1 + 8 | 0) + $0_1 | 0;
               $55($2_1 + 680 | 0, 5, HEAP32[$1_1 + 8 >> 2], HEAP32[$1_1 + 12 >> 2], Math_fround(1.0));
               $0_1 = $0_1 + 8 | 0;
               if (($0_1 | 0) != 56) {
                continue
               }
               break;
              };
              HEAP32[$2_1 + 64 >> 2] = 180;
              HEAP32[$2_1 + 68 >> 2] = 40;
              HEAP32[$2_1 + 56 >> 2] = 310;
              HEAP32[$2_1 + 60 >> 2] = 30;
              HEAP32[$2_1 + 48 >> 2] = 264;
              HEAP32[$2_1 + 52 >> 2] = 26;
              HEAP32[$2_1 + 40 >> 2] = 220;
              HEAP32[$2_1 + 44 >> 2] = 34;
              HEAP32[$2_1 + 32 >> 2] = 150;
              HEAP32[$2_1 + 36 >> 2] = 12;
              HEAP32[$2_1 + 24 >> 2] = 100;
              HEAP32[$2_1 + 28 >> 2] = 28;
              HEAP32[$2_1 + 16 >> 2] = 60;
              HEAP32[$2_1 + 20 >> 2] = 26;
              $0_1 = 0;
              while (1) {
               $1_1 = ($2_1 + 8 | 0) + $0_1 | 0;
               $55($2_1 + 680 | 0, 6, HEAP32[$1_1 + 8 >> 2], HEAP32[$1_1 + 12 >> 2], Math_fround(-1.0));
               $0_1 = $0_1 + 8 | 0;
               if (($0_1 | 0) != 56) {
                continue
               }
               break;
              };
              HEAP32[$2_1 + 64 >> 2] = 150;
              HEAP32[$2_1 + 68 >> 2] = 104;
              HEAP32[$2_1 + 56 >> 2] = 310;
              HEAP32[$2_1 + 60 >> 2] = 78;
              HEAP32[$2_1 + 48 >> 2] = 248;
              HEAP32[$2_1 + 52 >> 2] = 84;
              HEAP32[$2_1 + 40 >> 2] = 196;
              HEAP32[$2_1 + 44 >> 2] = 74;
              HEAP32[$2_1 + 32 >> 2] = 138;
              HEAP32[$2_1 + 36 >> 2] = 90;
              HEAP32[$2_1 + 24 >> 2] = 88;
              HEAP32[$2_1 + 28 >> 2] = 78;
              HEAP32[$2_1 + 16 >> 2] = 44;
              HEAP32[$2_1 + 20 >> 2] = 64;
              $0_1 = 0;
              while (1) {
               $1_1 = ($2_1 + 8 | 0) + $0_1 | 0;
               $55($2_1 + 680 | 0, 4, HEAP32[$1_1 + 8 >> 2], HEAP32[$1_1 + 12 >> 2], Math_fround(1.0));
               $0_1 = $0_1 + 8 | 0;
               if (($0_1 | 0) != 56) {
                continue
               }
               break;
              };
              HEAP32[$2_1 + 56 >> 2] = 334;
              HEAP32[$2_1 + 60 >> 2] = 70;
              HEAP32[$2_1 + 48 >> 2] = 300;
              HEAP32[$2_1 + 52 >> 2] = 96;
              HEAP32[$2_1 + 40 >> 2] = 210;
              HEAP32[$2_1 + 44 >> 2] = 102;
              HEAP32[$2_1 + 32 >> 2] = 156;
              HEAP32[$2_1 + 36 >> 2] = 100;
              HEAP32[$2_1 + 24 >> 2] = 140;
              HEAP32[$2_1 + 28 >> 2] = 116;
              HEAP32[$2_1 + 16 >> 2] = 70;
              HEAP32[$2_1 + 20 >> 2] = 88;
              $0_1 = 0;
              while (1) {
               $5_1 = $2_1 + 680 | 0;
               $4_1 = $2_1 + 8 | 0;
               $1_1 = $4_1 + $0_1 | 0;
               $55($5_1, 9, HEAP32[$1_1 + 8 >> 2], HEAP32[$1_1 + 12 >> 2], Math_fround(1.0));
               $0_1 = $0_1 + 8 | 0;
               if (($0_1 | 0) != 48) {
                continue
               }
               break;
              };
              $0_1 = HEAP32[$2_1 + 880 >> 2];
              if (!$0_1) {
               break block12
              }
              $16_1 = HEAPF32[$2_1 + 1088 >> 2];
              $26_1 = HEAPF32[$2_1 + 1084 >> 2];
              $1_1 = HEAP32[$2_1 + 876 >> 2];
              $24_1 = HEAPF32[$1_1 + 12 >> 2];
              $14_1 = HEAPF32[$1_1 + 16 >> 2];
              $159($4_1, $5_1, 196);
              HEAP32[$2_1 + 208 >> 2] = $0_1;
              HEAP32[$2_1 + 204 >> 2] = $1_1;
              $159($2_1 + 212 | 0, $2_1 + 884 | 0, 192);
              HEAPF32[$2_1 + 416 >> 2] = $16_1;
              $16_1 = Math_fround($14_1 - $16_1);
              HEAPF32[$2_1 + 408 >> 2] = $16_1;
              HEAPF32[$2_1 + 412 >> 2] = $26_1;
              $14_1 = Math_fround(Math_fround($24_1 + Math_fround($26_1 * Math_fround(-.5))) + Math_fround(26.0));
              HEAPF32[$2_1 + 404 >> 2] = $14_1;
              $159($2_1 + 420 | 0, $2_1 + 1092 | 0, 84);
              HEAPF32[$2_1 + 508 >> 2] = $16_1;
              HEAPF32[$2_1 + 504 >> 2] = $14_1;
              $159($2_1 + 512 | 0, $2_1 + 1184 | 0, 60);
              HEAP32[$2_1 + 572 >> 2] = 0;
              $159($2_1 + 576 | 0, $2_1 + 1248 | 0, 104);
              break block13;
             }
             $135($0_1, $4_1, 1058884);
             wasm2js_trap();
            }
            $135($0_1, $4_1, 1058868);
            wasm2js_trap();
           }
           $135($0_1, $4_1, 1058852);
           wasm2js_trap();
          }
          $135($0_1, $1_1, 1058900);
          wasm2js_trap();
         }
         $135($0_1 + 351 | 0, $1_1, 1058932);
         wasm2js_trap();
        }
        $135($0_1, $1_1, 1058916);
        wasm2js_trap();
       }
       $117(1, 82);
       wasm2js_trap();
      }
      $56($2_1 + 680 | 0, 1, 400, 96);
      HEAP32[$2_1 + 1352 >> 2] = 271828;
      $0_1 = $92(72, 1);
      if ($0_1) {
       $159($0_1, 1054921, 72);
       $10($2_1 + 992 | 0, 1, 1);
       HEAP32[$2_1 + 1e3 >> 2] = 72;
       HEAP32[$2_1 + 996 >> 2] = $0_1;
       HEAP32[$2_1 + 992 >> 2] = 72;
       $0_1 = 0;
       block14 : {
        block15 : {
         while (1) {
          $1_1 = HEAP32[$2_1 + 784 >> 2];
          if ($1_1 >>> 0 <= $0_1 >>> 0) {
           break block14
          }
          HEAP8[HEAP32[$2_1 + 780 >> 2] + $0_1 | 0] = 3;
          $1_1 = HEAP32[$2_1 + 784 >> 2];
          if ($1_1 >>> 0 <= $0_1 + 399 >>> 0) {
           break block15
          }
          HEAP8[(HEAP32[$2_1 + 780 >> 2] + $0_1 | 0) + 399 | 0] = 3;
          $0_1 = $0_1 + 400 | 0;
          if (($0_1 | 0) != 38400) {
           continue
          }
          break;
         };
         $1_1 = 0;
         while (1) {
          block17 : {
           block16 : {
            $5_1 = $1_1 + 38e3 | 0;
            $0_1 = HEAP32[$2_1 + 784 >> 2];
            if ($5_1 >>> 0 < $0_1 >>> 0) {
             $4_1 = $1_1 + 1 | 0;
             HEAP8[$5_1 + HEAP32[$2_1 + 780 >> 2] | 0] = 3;
             $0_1 = 36400;
             while (1) {
              $6_1 = $0_1 + $1_1 | 0;
              $5_1 = HEAP32[$2_1 + 784 >> 2];
              if ($6_1 >>> 0 >= $5_1 >>> 0) {
               break block16
              }
              HEAP8[(HEAP32[$2_1 + 780 >> 2] + $1_1 | 0) + $0_1 | 0] = 18;
              $0_1 = $0_1 + 400 | 0;
              if (($0_1 | 0) != 38e3) {
               continue
              }
              break;
             };
             break block17;
            }
            $135($5_1, $0_1, 1055964);
            wasm2js_trap();
           }
           $135($6_1, $5_1, 1055980);
           wasm2js_trap();
          }
          $1_1 = $4_1;
          if (($1_1 | 0) != 400) {
           continue
          }
          break;
         };
         $74($2_1 + 680 | 0, 4, 60, 56, 9);
         $0_1 = 60;
         while (1) {
          $1_1 = $2_1 + 680 | 0;
          $54($1_1, $0_1, 60, 16);
          $0_1 = $0_1 + 1 | 0;
          if (($0_1 | 0) != 68) {
           continue
          }
          break;
         };
         $74($1_1, 72, 58, 16, 6);
         $74($1_1, 93, 54, 16, 6);
         $74($1_1, 118, 58, 20, 7);
         $74($1_1, 146, 52, 16, 7);
         $1_1 = 26;
         while (1) {
          $0_1 = 151;
          while (1) {
           $54($2_1 + 680 | 0, $0_1, $1_1, 10);
           $0_1 = $0_1 + 1 | 0;
           if (($0_1 | 0) != 154) {
            continue
           }
           break;
          };
          $1_1 = $1_1 + 1 | 0;
          if (($1_1 | 0) != 52) {
           continue
          }
          break;
         };
         $0_1 = 150;
         while (1) {
          $1_1 = $2_1 + 680 | 0;
          $54($1_1, $0_1, 26, 10);
          $0_1 = $0_1 + 1 | 0;
          if (($0_1 | 0) != 155) {
           continue
          }
          break;
         };
         $74($1_1, 172, 82, 46, 6);
         $0_1 = 178;
         while (1) {
          $54($2_1 + 680 | 0, $0_1, 74, 19);
          $0_1 = $0_1 + 1 | 0;
          if (($0_1 | 0) != 214) {
           continue
          }
          break;
         };
         $0_1 = 176;
         while (1) {
          $54($2_1 + 680 | 0, $0_1, 73, 19);
          $0_1 = $0_1 + 1 | 0;
          if (($0_1 | 0) != 179) {
           continue
          }
          break;
         };
         $1_1 = 72;
         $0_1 = 0;
         while (1) {
          $4_1 = $0_1;
          $0_1 = 213;
          while (1) {
           $54($2_1 + 680 | 0, $0_1, $1_1, 19);
           $0_1 = $0_1 + 1 | 0;
           if (($0_1 | 0) != 216) {
            continue
           }
           break;
          };
          $0_1 = 1;
          $1_1 = 73;
          if (!($4_1 & 1)) {
           continue
          }
          break;
         };
         $0_1 = 75;
         while (1) {
          $54($2_1 + 680 | 0, 178, $0_1, 19);
          $0_1 = $0_1 + 1 | 0;
          if (($0_1 | 0) != 82) {
           continue
          }
          break;
         };
         $0_1 = 75;
         while (1) {
          $54($2_1 + 680 | 0, 213, $0_1, 19);
          $0_1 = $0_1 + 1 | 0;
          if (($0_1 | 0) != 82) {
           continue
          }
          break;
         };
         $0_1 = 179;
         while (1) {
          $54($2_1 + 680 | 0, $0_1, 81, 19);
          $0_1 = $0_1 + 1 | 0;
          if (($0_1 | 0) != 213) {
           continue
          }
          break;
         };
         $1_1 = 75;
         while (1) {
          $0_1 = 179;
          while (1) {
           $54($2_1 + 680 | 0, $0_1, $1_1, 0);
           $0_1 = $0_1 + 1 | 0;
           if (($0_1 | 0) != 213) {
            continue
           }
           break;
          };
          $1_1 = $1_1 + 1 | 0;
          if (($1_1 | 0) != 81) {
           continue
          }
          break;
         };
         $0_1 = 186;
         while (1) {
          $54($2_1 + 680 | 0, $0_1, 74, 21);
          $0_1 = $0_1 + 1 | 0;
          if (($0_1 | 0) != 188) {
           continue
          }
          break;
         };
         $4_1 = $2_1 + 956 | 0;
         $0_1 = HEAP32[$2_1 + 964 >> 2];
         if (($0_1 | 0) == HEAP32[$2_1 + 956 >> 2]) {
          $36($4_1)
         }
         $1_1 = HEAP32[$2_1 + 960 >> 2] + Math_imul($0_1, 20) | 0;
         HEAP8[$1_1 + 16 | 0] = 0;
         HEAP32[$1_1 + 8 >> 2] = 1149763584;
         HEAP32[$1_1 + 12 >> 2] = 1128267776;
         HEAP32[$1_1 >> 2] = 1169358848;
         HEAP32[$1_1 + 4 >> 2] = 1159069696;
         HEAP32[$2_1 + 964 >> 2] = $0_1 + 1;
         $0_1 = 200;
         while (1) {
          $54($2_1 + 680 | 0, $0_1, 68, 19);
          $0_1 = $0_1 + 1 | 0;
          if (($0_1 | 0) != 209) {
           continue
          }
          break;
         };
         $0_1 = 69;
         while (1) {
          $54($2_1 + 680 | 0, 200, $0_1, 19);
          $0_1 = $0_1 + 1 | 0;
          if (($0_1 | 0) != 72) {
           continue
          }
          break;
         };
         $0_1 = 69;
         while (1) {
          $54($2_1 + 680 | 0, 208, $0_1, 19);
          $0_1 = $0_1 + 1 | 0;
          if (($0_1 | 0) != 72) {
           continue
          }
          break;
         };
         $1_1 = 69;
         while (1) {
          $0_1 = 201;
          while (1) {
           $54($2_1 + 680 | 0, $0_1, $1_1, 0);
           $0_1 = $0_1 + 1 | 0;
           if (($0_1 | 0) != 208) {
            continue
           }
           break;
          };
          $1_1 = $1_1 + 1 | 0;
          if (($1_1 | 0) != 74) {
           continue
          }
          break;
         };
         $0_1 = 170;
         while (1) {
          $54($2_1 + 680 | 0, $0_1, 70, 16);
          $0_1 = $0_1 + 1 | 0;
          if (($0_1 | 0) != 175) {
           continue
          }
          break;
         };
         $0_1 = 165;
         while (1) {
          $54($2_1 + 680 | 0, $0_1, 64, 16);
          $0_1 = $0_1 + 1 | 0;
          if (($0_1 | 0) != 170) {
           continue
          }
          break;
         };
         $0_1 = 160;
         while (1) {
          $1_1 = $2_1 + 680 | 0;
          $54($1_1, $0_1, 58, 16);
          $0_1 = $0_1 + 1 | 0;
          if (($0_1 | 0) != 165) {
           continue
          }
          break;
         };
         $74($1_1, 226, 58, 38, 9);
         $1_1 = 59;
         while (1) {
          $0_1 = 239;
          while (1) {
           $54($2_1 + 680 | 0, $0_1, $1_1, 10);
           $0_1 = $0_1 + 1 | 0;
           if (($0_1 | 0) != 250) {
            continue
           }
           break;
          };
          $1_1 = $1_1 + 1 | 0;
          if (($1_1 | 0) != 63) {
           continue
          }
          break;
         };
         $0_1 = 240;
         while (1) {
          $54($2_1 + 680 | 0, $0_1, 58, 21);
          $0_1 = $0_1 + 1 | 0;
          if (($0_1 | 0) != 242) {
           continue
          }
          break;
         };
         $0_1 = 240;
         while (1) {
          $54($2_1 + 680 | 0, $0_1, 63, 10);
          $0_1 = $0_1 + 1 | 0;
          if (($0_1 | 0) != 250) {
           continue
          }
          break;
         };
         $1_1 = 59;
         while (1) {
          $0_1 = 240;
          while (1) {
           $54($2_1 + 680 | 0, $0_1, $1_1, 0);
           $0_1 = $0_1 + 1 | 0;
           if (($0_1 | 0) != 249) {
            continue
           }
           break;
          };
          $1_1 = $1_1 + 1 | 0;
          if (($1_1 | 0) != 63) {
           continue
          }
          break;
         };
         $0_1 = HEAP32[$2_1 + 964 >> 2];
         if (($0_1 | 0) == HEAP32[$2_1 + 956 >> 2]) {
          $36($4_1)
         }
         $1_1 = HEAP32[$2_1 + 960 >> 2] + Math_imul($0_1, 20) | 0;
         HEAP8[$1_1 + 16 | 0] = 0;
         HEAP32[$1_1 + 8 >> 2] = 1132462080;
         HEAP32[$1_1 + 12 >> 2] = 1124073472;
         HEAP32[$1_1 >> 2] = 1173422080;
         HEAP32[$1_1 + 4 >> 2] = 1156317184;
         HEAP32[$2_1 + 964 >> 2] = $0_1 + 1;
         $0_1 = $2_1 + 680 | 0;
         $74($0_1, 272, 54, 16, 6);
         $74($0_1, 296, 60, 22, 7);
         $74($0_1, 330, 56, 16, 6);
         $74($0_1, 356, 52, 40, 10);
         $0_1 = 368;
         while (1) {
          $54($2_1 + 680 | 0, $0_1, 52, 21);
          $0_1 = $0_1 + 1 | 0;
          if (($0_1 | 0) != 371) {
           continue
          }
          break;
         };
         $1_1 = 53;
         while (1) {
          $0_1 = 367;
          while (1) {
           $54($2_1 + 680 | 0, $0_1, $1_1, 0);
           $0_1 = $0_1 + 1 | 0;
           if (($0_1 | 0) != 375) {
            continue
           }
           break;
          };
          $1_1 = $1_1 + 1 | 0;
          if (($1_1 | 0) != 56) {
           continue
          }
          break;
         };
         $0_1 = 367;
         while (1) {
          $54($2_1 + 680 | 0, $0_1, 56, 10);
          $0_1 = $0_1 + 1 | 0;
          if (($0_1 | 0) != 375) {
           continue
          }
          break;
         };
         $0_1 = HEAP32[$2_1 + 964 >> 2];
         if (($0_1 | 0) == HEAP32[$2_1 + 956 >> 2]) {
          $36($4_1)
         }
         $1_1 = HEAP32[$2_1 + 960 >> 2] + Math_imul($0_1, 20) | 0;
         HEAP8[$1_1 + 16 | 0] = 0;
         HEAP32[$1_1 + 8 >> 2] = 1132462080;
         HEAP32[$1_1 + 12 >> 2] = 1119879168;
         HEAP32[$1_1 >> 2] = 1178042368;
         HEAP32[$1_1 + 4 >> 2] = 1154744320;
         HEAP32[$2_1 + 964 >> 2] = $0_1 + 1;
         $74($2_1 + 680 | 0, 378, 84, 14, 4);
         $0_1 = 372;
         while (1) {
          $54($2_1 + 680 | 0, $0_1, 70, 16);
          $0_1 = $0_1 + 1 | 0;
          if (($0_1 | 0) != 376) {
           continue
          }
          break;
         };
         $0_1 = 380;
         while (1) {
          $1_1 = $2_1 + 680 | 0;
          $54($1_1, $0_1, 76, 16);
          $0_1 = $0_1 + 1 | 0;
          if (($0_1 | 0) != 384) {
           continue
          }
          break;
         };
         $74($1_1, 60, 26, 16, 5);
         $74($1_1, 112, 18, 26, 6);
         $74($1_1, 180, 24, 16, 5);
         $74($1_1, 260, 20, 16, 5);
         $74($1_1, 360, 16, 18, 5);
         HEAP32[$2_1 + 144 >> 2] = 350;
         HEAP32[$2_1 + 148 >> 2] = 22;
         HEAP32[$2_1 + 136 >> 2] = 340;
         HEAP32[$2_1 + 140 >> 2] = 26;
         HEAP32[$2_1 + 128 >> 2] = 328;
         HEAP32[$2_1 + 132 >> 2] = 30;
         HEAP32[$2_1 + 120 >> 2] = 316;
         HEAP32[$2_1 + 124 >> 2] = 34;
         HEAP32[$2_1 + 112 >> 2] = 304;
         HEAP32[$2_1 + 116 >> 2] = 38;
         HEAP32[$2_1 + 104 >> 2] = 292;
         HEAP32[$2_1 + 108 >> 2] = 34;
         HEAP32[$2_1 + 96 >> 2] = 282;
         HEAP32[$2_1 + 100 >> 2] = 30;
         HEAP32[$2_1 + 88 >> 2] = 256;
         HEAP32[$2_1 + 92 >> 2] = 30;
         HEAP32[$2_1 + 80 >> 2] = 246;
         HEAP32[$2_1 + 84 >> 2] = 34;
         HEAP32[$2_1 + 72 >> 2] = 236;
         HEAP32[$2_1 + 76 >> 2] = 38;
         HEAP32[$2_1 + 64 >> 2] = 210;
         HEAP32[$2_1 + 68 >> 2] = 36;
         HEAP32[$2_1 + 56 >> 2] = 200;
         HEAP32[$2_1 + 60 >> 2] = 30;
         HEAP32[$2_1 + 48 >> 2] = 166;
         HEAP32[$2_1 + 52 >> 2] = 34;
         HEAP32[$2_1 + 40 >> 2] = 156;
         HEAP32[$2_1 + 44 >> 2] = 30;
         HEAP32[$2_1 + 32 >> 2] = 100;
         HEAP32[$2_1 + 36 >> 2] = 22;
         HEAP32[$2_1 + 24 >> 2] = 96;
         HEAP32[$2_1 + 28 >> 2] = 30;
         HEAP32[$2_1 + 16 >> 2] = 84;
         HEAP32[$2_1 + 20 >> 2] = 34;
         HEAP32[$2_1 + 8 >> 2] = 0;
         HEAP32[$2_1 + 12 >> 2] = 17;
         $0_1 = 0;
         while (1) {
          $1_1 = ($2_1 + 8 | 0) + $0_1 | 0;
          $62($2_1 + 680 | 0, HEAP32[$1_1 + 8 >> 2], HEAP32[$1_1 + 12 >> 2], 5, 1, 9);
          $0_1 = $0_1 + 8 | 0;
          if (($0_1 | 0) != 136) {
           continue
          }
          break;
         };
         $1_1 = $2_1 + 896 | 0;
         $4_1 = HEAP32[$2_1 + 904 >> 2];
         if (($4_1 | 0) == HEAP32[$2_1 + 896 >> 2]) {
          $38($1_1)
         }
         $0_1 = HEAP32[$2_1 + 900 >> 2] + Math_imul($4_1, 24) | 0;
         HEAP8[$0_1 + 20 | 0] = 0;
         HEAP32[$0_1 + 16 >> 2] = 1060991140;
         HEAP32[$0_1 + 8 >> 2] = 1128267776;
         HEAP32[$0_1 + 12 >> 2] = 1149239296;
         HEAP32[$0_1 >> 2] = 1163395072;
         HEAP32[$0_1 + 4 >> 2] = 1143996416;
         $0_1 = $4_1 + 1 | 0;
         HEAP32[$2_1 + 904 >> 2] = $0_1;
         if (($0_1 | 0) == HEAP32[$2_1 + 896 >> 2]) {
          $38($1_1)
         }
         $0_1 = HEAP32[$2_1 + 900 >> 2] + Math_imul($0_1, 24) | 0;
         HEAP8[$0_1 + 20 | 0] = 0;
         HEAP32[$0_1 + 16 >> 2] = 1061662228;
         HEAP32[$0_1 + 8 >> 2] = 1128267776;
         HEAP32[$0_1 + 12 >> 2] = 1151336448;
         HEAP32[$0_1 >> 2] = 1166737408;
         HEAP32[$0_1 + 4 >> 2] = 1141899264;
         $0_1 = $4_1 + 2 | 0;
         HEAP32[$2_1 + 904 >> 2] = $0_1;
         if (($0_1 | 0) == HEAP32[$2_1 + 896 >> 2]) {
          $38($1_1)
         }
         $0_1 = HEAP32[$2_1 + 900 >> 2] + Math_imul($0_1, 24) | 0;
         HEAP8[$0_1 + 20 | 0] = 0;
         HEAP32[$0_1 + 16 >> 2] = 1061662228;
         HEAP32[$0_1 + 8 >> 2] = 1128267776;
         HEAP32[$0_1 + 12 >> 2] = 1151336448;
         HEAP32[$0_1 >> 2] = 1171980288;
         HEAP32[$0_1 + 4 >> 2] = 1141899264;
         $0_1 = $4_1 + 3 | 0;
         HEAP32[$2_1 + 904 >> 2] = $0_1;
         if (($0_1 | 0) == HEAP32[$2_1 + 896 >> 2]) {
          $38($1_1)
         }
         $0_1 = HEAP32[$2_1 + 900 >> 2] + Math_imul($0_1, 24) | 0;
         HEAP8[$0_1 + 20 | 0] = 0;
         HEAP32[$0_1 + 16 >> 2] = 1061662228;
         HEAP32[$0_1 + 8 >> 2] = 1128267776;
         HEAP32[$0_1 + 12 >> 2] = 1151860736;
         HEAP32[$0_1 >> 2] = 1176567808;
         HEAP32[$0_1 + 4 >> 2] = 1138753536;
         $0_1 = $4_1 + 4 | 0;
         HEAP32[$2_1 + 904 >> 2] = $0_1;
         if (($0_1 | 0) == HEAP32[$2_1 + 896 >> 2]) {
          $38($1_1)
         }
         $0_1 = HEAP32[$2_1 + 900 >> 2] + Math_imul($0_1, 24) | 0;
         HEAP8[$0_1 + 20 | 0] = 0;
         HEAP32[$0_1 + 16 >> 2] = 1060320051;
         HEAP32[$0_1 + 8 >> 2] = 1126170624;
         HEAP32[$0_1 + 12 >> 2] = 1146093568;
         HEAP32[$0_1 >> 2] = 1168441344;
         HEAP32[$0_1 + 4 >> 2] = 1153957888;
         HEAP32[$2_1 + 904 >> 2] = $4_1 + 5;
         $0_1 = $2_1 + 680 | 0;
         $75($0_1, 82, 87, 58, 1);
         $75($0_1, 120, 134, 58, 2);
         $0_1 = 16950;
         block23 : {
          block22 : {
           block18 : {
            while (1) {
             $1_1 = HEAP32[$2_1 + 796 >> 2];
             if ($1_1 >>> 0 <= $0_1 >>> 0) {
              break block18
             }
             HEAP8[HEAP32[$2_1 + 792 >> 2] + $0_1 | 0] = 3;
             $0_1 = $0_1 + 400 | 0;
             if (($0_1 | 0) != 20950) {
              continue
             }
             break;
            };
            $9_1 = $2_1 + 680 | 0;
            $75($9_1, 300, 304, 60, 1);
            $1_1 = 0;
            block21 : {
             block20 : {
              $11_1 = HEAP32[$9_1 + 524 >> 2];
              if (($11_1 | 0) > 0) {
               $5_1 = HEAP32[$9_1 + 528 >> 2];
               $10_1 = ($5_1 | 0) > 0 ? $5_1 : 0;
               $6_1 = HEAP32[$9_1 + 148 >> 2];
               $7_1 = HEAP32[$9_1 + 152 >> 2];
               while (1) {
                $4_1 = 0;
                block19 : {
                 while (1) {
                  $0_1 = $5_1;
                  if (($4_1 | 0) == ($10_1 | 0)) {
                   break block19
                  }
                  $0_1 = $51($9_1, $1_1, $4_1);
                  $4_1 = $4_1 + 1 | 0;
                  $0_1 = $0_1 & 255;
                  if (!(($0_1 >>> 0 > 27 ? ($0_1 | 0) != 9 : 129676414 >>> $0_1 | 0) & 1)) {
                   continue
                  }
                  break;
                 };
                 $0_1 = $4_1 - 1 | 0;
                }
                if (($1_1 | 0) == ($7_1 | 0)) {
                 break block20
                }
                HEAP16[$6_1 + ($1_1 << 1) >> 1] = $0_1;
                $1_1 = $1_1 + 1 | 0;
                if (($11_1 | 0) != ($1_1 | 0)) {
                 continue
                }
                break;
               };
              }
              break block21;
             }
             $135($7_1, $7_1, 1053844);
             wasm2js_trap();
            }
            $1_1 = 0;
            $0_1 = 0;
            while (1) {
             $4_1 = HEAP32[$2_1 + 832 >> 2];
             if ($4_1 >>> 0 <= $0_1 >>> 0) {
              break block22
             }
             HEAP16[HEAP32[$2_1 + 828 >> 2] + $1_1 >> 1] = 96;
             $1_1 = $1_1 + 2 | 0;
             $0_1 = $0_1 + 1 | 0;
             if (($0_1 | 0) != 400) {
              continue
             }
             break;
            };
            $0_1 = $2_1 + 680 | 0;
            $67($0_1, 12, 60, 1054993, 12, 23);
            $67($0_1, 245, 58, 1055005, 12, 23);
            $67($0_1, 124, 18, 1055017, 12, 23);
            $67($0_1, 190, 74, 1055029, 16, 19);
            $67($0_1, 307, 60, 1055045, 13, 23);
            $67($0_1, 380, 52, 1055058, 9, 23);
            if (HEAPU32[$2_1 + 880 >> 2] >= 2) {
             $0_1 = HEAP32[$2_1 + 876 >> 2];
             $1_1 = HEAP32[$0_1 + 36 >> 2];
             $0_1 = HEAP32[$0_1 + 40 >> 2];
             HEAP32[$2_1 + 1236 >> 2] = $1_1;
             HEAP32[$2_1 + 1240 >> 2] = $0_1;
            }
            HEAP32[$2_1 + 744 >> 2] = 16842753;
            HEAP32[$2_1 + 748 >> 2] = 1;
            HEAP32[$2_1 + 736 >> 2] = 1173655552;
            HEAP32[$2_1 + 740 >> 2] = 1155039232;
            HEAP32[$2_1 + 728 >> 2] = 0;
            HEAP32[$2_1 + 732 >> 2] = 0;
            HEAP32[$2_1 + 720 >> 2] = 15;
            HEAP32[$2_1 + 724 >> 2] = 15;
            HEAP32[$2_1 + 712 >> 2] = 1070386381;
            HEAP32[$2_1 + 716 >> 2] = 0;
            HEAP32[$2_1 + 704 >> 2] = 1114636288;
            HEAP32[$2_1 + 708 >> 2] = 1114636288;
            HEAP32[$2_1 + 696 >> 2] = 1173655552;
            HEAP32[$2_1 + 700 >> 2] = 1155039232;
            HEAP32[$2_1 + 692 >> 2] = 17;
            HEAP32[$2_1 + 688 >> 2] = 1055067;
            $0_1 = $2_1 + 680 | 0;
            $57($0_1, 3, 1055336, 14, 24, 60, 1055296, 5, 4, 0);
            $57($0_1, 2, 1055432, 13, 36, 60, 1055384, 1, 1055392, 5);
            $57($0_1, 1, 1055596, 10, 46, 60, 1055572, 3, 4, 0);
            $57($0_1, 3, 1055756, 6, 386, 52, 1055732, 3, 4, 0);
            $1_1 = $2_1 + 968 | 0;
            $4_1 = HEAP32[$2_1 + 976 >> 2];
            if (($4_1 | 0) == HEAP32[$2_1 + 968 >> 2]) {
             $17($1_1)
            }
            $0_1 = HEAP32[$2_1 + 972 >> 2] + Math_imul($4_1, 12) | 0;
            HEAP8[$0_1 + 8 | 0] = 3;
            HEAP32[$0_1 >> 2] = 1132986368;
            HEAP32[$0_1 + 4 >> 2] = 1156579328;
            $0_1 = $4_1 + 1 | 0;
            HEAP32[$2_1 + 976 >> 2] = $0_1;
            if (($0_1 | 0) == HEAP32[$2_1 + 968 >> 2]) {
             $17($1_1)
            }
            $0_1 = HEAP32[$2_1 + 972 >> 2] + Math_imul($0_1, 12) | 0;
            HEAP8[$0_1 + 8 | 0] = 0;
            HEAP32[$0_1 >> 2] = 1143209984;
            HEAP32[$0_1 + 4 >> 2] = 1156579328;
            $0_1 = $4_1 + 2 | 0;
            HEAP32[$2_1 + 976 >> 2] = $0_1;
            if (($0_1 | 0) == HEAP32[$2_1 + 968 >> 2]) {
             $17($1_1)
            }
            $0_1 = HEAP32[$2_1 + 972 >> 2] + Math_imul($0_1, 12) | 0;
            HEAP8[$0_1 + 8 | 0] = 2;
            HEAP32[$0_1 >> 2] = 1148452864;
            HEAP32[$0_1 + 4 >> 2] = 1156579328;
            $0_1 = $4_1 + 3 | 0;
            HEAP32[$2_1 + 976 >> 2] = $0_1;
            if (($0_1 | 0) == HEAP32[$2_1 + 968 >> 2]) {
             $17($1_1)
            }
            $0_1 = HEAP32[$2_1 + 972 >> 2] + Math_imul($0_1, 12) | 0;
            HEAP8[$0_1 + 8 | 0] = 16;
            HEAP32[$0_1 >> 2] = 1150943232;
            HEAP32[$0_1 + 4 >> 2] = 1156579328;
            $0_1 = $4_1 + 4 | 0;
            HEAP32[$2_1 + 976 >> 2] = $0_1;
            if (($0_1 | 0) == HEAP32[$2_1 + 968 >> 2]) {
             $17($1_1)
            }
            $0_1 = HEAP32[$2_1 + 972 >> 2] + Math_imul($0_1, 12) | 0;
            HEAP8[$0_1 + 8 | 0] = 1;
            HEAP32[$0_1 >> 2] = 1154088960;
            HEAP32[$0_1 + 4 >> 2] = 1156579328;
            $0_1 = $4_1 + 5 | 0;
            HEAP32[$2_1 + 976 >> 2] = $0_1;
            if (($0_1 | 0) == HEAP32[$2_1 + 968 >> 2]) {
             $17($1_1)
            }
            $0_1 = HEAP32[$2_1 + 972 >> 2] + Math_imul($0_1, 12) | 0;
            HEAP8[$0_1 + 8 | 0] = 5;
            HEAP32[$0_1 >> 2] = 1155923968;
            HEAP32[$0_1 + 4 >> 2] = 1156579328;
            $0_1 = $4_1 + 6 | 0;
            HEAP32[$2_1 + 976 >> 2] = $0_1;
            if (($0_1 | 0) == HEAP32[$2_1 + 968 >> 2]) {
             $17($1_1)
            }
            $0_1 = HEAP32[$2_1 + 972 >> 2] + Math_imul($0_1, 12) | 0;
            HEAP8[$0_1 + 8 | 0] = 6;
            HEAP32[$0_1 >> 2] = 1156448256;
            HEAP32[$0_1 + 4 >> 2] = 1156579328;
            $0_1 = $4_1 + 7 | 0;
            HEAP32[$2_1 + 976 >> 2] = $0_1;
            if (($0_1 | 0) == HEAP32[$2_1 + 968 >> 2]) {
             $17($1_1)
            }
            $0_1 = HEAP32[$2_1 + 972 >> 2] + Math_imul($0_1, 12) | 0;
            HEAP8[$0_1 + 8 | 0] = 18;
            HEAP32[$0_1 >> 2] = 1157955584;
            HEAP32[$0_1 + 4 >> 2] = 1156579328;
            $0_1 = $4_1 + 8 | 0;
            HEAP32[$2_1 + 976 >> 2] = $0_1;
            if (($0_1 | 0) == HEAP32[$2_1 + 968 >> 2]) {
             $17($1_1)
            }
            $0_1 = HEAP32[$2_1 + 972 >> 2] + Math_imul($0_1, 12) | 0;
            HEAP8[$0_1 + 8 | 0] = 11;
            HEAP32[$0_1 >> 2] = 1178877952;
            HEAP32[$0_1 + 4 >> 2] = 1154482176;
            $0_1 = $4_1 + 9 | 0;
            HEAP32[$2_1 + 976 >> 2] = $0_1;
            if (($0_1 | 0) == HEAP32[$2_1 + 968 >> 2]) {
             $17($1_1)
            }
            $0_1 = HEAP32[$2_1 + 972 >> 2] + Math_imul($0_1, 12) | 0;
            HEAP8[$0_1 + 8 | 0] = 1;
            HEAP32[$0_1 >> 2] = 1178222592;
            HEAP32[$0_1 + 4 >> 2] = 1154482176;
            $0_1 = $4_1 + 10 | 0;
            HEAP32[$2_1 + 976 >> 2] = $0_1;
            if (($0_1 | 0) == HEAP32[$2_1 + 968 >> 2]) {
             $17($1_1)
            }
            $0_1 = HEAP32[$2_1 + 972 >> 2] + Math_imul($0_1, 12) | 0;
            HEAP8[$0_1 + 8 | 0] = 2;
            HEAP32[$0_1 >> 2] = 1177894912;
            HEAP32[$0_1 + 4 >> 2] = 1154482176;
            $0_1 = $4_1 + 11 | 0;
            HEAP32[$2_1 + 976 >> 2] = $0_1;
            if (($0_1 | 0) == HEAP32[$2_1 + 968 >> 2]) {
             $17($1_1)
            }
            $0_1 = HEAP32[$2_1 + 972 >> 2] + Math_imul($0_1, 12) | 0;
            HEAP8[$0_1 + 8 | 0] = 12;
            HEAP32[$0_1 >> 2] = 1170374656;
            HEAP32[$0_1 + 4 >> 2] = 1158938624;
            $0_1 = $4_1 + 12 | 0;
            HEAP32[$2_1 + 976 >> 2] = $0_1;
            if (($0_1 | 0) == HEAP32[$2_1 + 968 >> 2]) {
             $17($1_1)
            }
            $0_1 = HEAP32[$2_1 + 972 >> 2] + Math_imul($0_1, 12) | 0;
            HEAP8[$0_1 + 8 | 0] = 6;
            HEAP32[$0_1 >> 2] = 1169588224;
            HEAP32[$0_1 + 4 >> 2] = 1158938624;
            $0_1 = $4_1 + 13 | 0;
            HEAP32[$2_1 + 976 >> 2] = $0_1;
            if (($0_1 | 0) == HEAP32[$2_1 + 968 >> 2]) {
             $17($1_1)
            }
            $0_1 = HEAP32[$2_1 + 972 >> 2] + Math_imul($0_1, 12) | 0;
            HEAP8[$0_1 + 8 | 0] = 5;
            HEAP32[$0_1 >> 2] = 1171423232;
            HEAP32[$0_1 + 4 >> 2] = 1158938624;
            $0_1 = $4_1 + 14 | 0;
            HEAP32[$2_1 + 976 >> 2] = $0_1;
            if (($0_1 | 0) == HEAP32[$2_1 + 968 >> 2]) {
             $17($1_1)
            }
            $0_1 = HEAP32[$2_1 + 972 >> 2] + Math_imul($0_1, 12) | 0;
            HEAP8[$0_1 + 8 | 0] = 13;
            HEAP32[$0_1 >> 2] = 1173127168;
            HEAP32[$0_1 + 4 >> 2] = 1156055040;
            $0_1 = $4_1 + 15 | 0;
            HEAP32[$2_1 + 976 >> 2] = $0_1;
            if (($0_1 | 0) == HEAP32[$2_1 + 968 >> 2]) {
             $17($1_1)
            }
            $0_1 = HEAP32[$2_1 + 972 >> 2] + Math_imul($0_1, 12) | 0;
            HEAP8[$0_1 + 8 | 0] = 17;
            HEAP32[$0_1 >> 2] = 1174306816;
            HEAP32[$0_1 + 4 >> 2] = 1156055040;
            $0_1 = $4_1 + 16 | 0;
            HEAP32[$2_1 + 976 >> 2] = $0_1;
            if (($0_1 | 0) == HEAP32[$2_1 + 968 >> 2]) {
             $17($1_1)
            }
            $0_1 = HEAP32[$2_1 + 972 >> 2] + Math_imul($0_1, 12) | 0;
            HEAP8[$0_1 + 8 | 0] = 7;
            HEAP32[$0_1 >> 2] = 1162149888;
            HEAP32[$0_1 + 4 >> 2] = 1155006464;
            $0_1 = $4_1 + 17 | 0;
            HEAP32[$2_1 + 976 >> 2] = $0_1;
            if (($0_1 | 0) == HEAP32[$2_1 + 968 >> 2]) {
             $17($1_1)
            }
            $0_1 = HEAP32[$2_1 + 972 >> 2] + Math_imul($0_1, 12) | 0;
            HEAP8[$0_1 + 8 | 0] = 14;
            HEAP32[$0_1 >> 2] = 1166049280;
            HEAP32[$0_1 + 4 >> 2] = 1156055040;
            $0_1 = $4_1 + 18 | 0;
            HEAP32[$2_1 + 976 >> 2] = $0_1;
            if (($0_1 | 0) == HEAP32[$2_1 + 968 >> 2]) {
             $17($1_1)
            }
            $0_1 = HEAP32[$2_1 + 972 >> 2] + Math_imul($0_1, 12) | 0;
            HEAP8[$0_1 + 8 | 0] = 7;
            HEAP32[$0_1 >> 2] = 1176059904;
            HEAP32[$0_1 + 4 >> 2] = 1156579328;
            $0_1 = $4_1 + 19 | 0;
            HEAP32[$2_1 + 976 >> 2] = $0_1;
            if (($0_1 | 0) == HEAP32[$2_1 + 968 >> 2]) {
             $17($1_1)
            }
            $0_1 = HEAP32[$2_1 + 972 >> 2] + Math_imul($0_1, 12) | 0;
            HEAP8[$0_1 + 8 | 0] = 15;
            HEAP32[$0_1 >> 2] = 1164771328;
            HEAP32[$0_1 + 4 >> 2] = 1141899264;
            $0_1 = $4_1 + 20 | 0;
            HEAP32[$2_1 + 976 >> 2] = $0_1;
            if (($0_1 | 0) == HEAP32[$2_1 + 968 >> 2]) {
             $17($1_1)
            }
            $0_1 = HEAP32[$2_1 + 972 >> 2] + Math_imul($0_1, 12) | 0;
            HEAP8[$0_1 + 8 | 0] = 14;
            HEAP32[$0_1 >> 2] = 1166311424;
            HEAP32[$0_1 + 4 >> 2] = 1141899264;
            HEAP32[$2_1 + 976 >> 2] = $4_1 + 21;
            $1_1 = $2_1 + 680 | 0;
            $65($1_1, 1055828, 16, 126, 58, 1055764, 8, 32);
            $65($1_1, 1055916, 15, 232, 58, 1055844, 9, 36);
            $66($1_1, 65, 60, 1);
            $66($1_1, 68, 26, 1);
            $66($1_1, 206, 74, 2);
            $66($1_1, 300, 60, 2);
            $66($1_1, 152, 26, 3);
            $66($1_1, 370, 16, 3);
            HEAP32[$2_1 + 1224 >> 2] = 6;
            $0_1 = 0;
            $61($1_1, 8, 100, 52, 0);
            $61($1_1, 9, 204, 72, 0);
            $61($1_1, 4, 188, 22, 0);
            $61($1_1, 4, 245, 61, 0);
            $61($1_1, 4, 386, 82, 0);
            $63($1_1, 196, 81, 1, $2_1, 1);
            $63($1_1, 202, 74, 0, 15, 0);
            $63($1_1, 268, 20, 0, 25, 0);
            $63($1_1, 312, 60, 0, 12, 0);
            $63($1_1, 247, 63, 1, $2_1, 1);
            $63($1_1, 372, 56, 0, 18, 1);
            $63($1_1, 130, 18, 0, 20, 0);
            $63($1_1, 338, 56, 0, 10, 0);
            $68($1_1, 66, 58, 8, Math_fround(3.0));
            $68($1_1, 86, 54, 8, Math_fround(4.0));
            $68($1_1, 108, 52, 10, Math_fround(3.0));
            $60($1_1, 140, 50, 6, 0, -4);
            $68($1_1, 160, 50, 14, Math_fround(4.0));
            $60($1_1, 180, 72, 10, 3, 0);
            $60($1_1, 182, 78, 10, 3, 0);
            $68($1_1, 214, 70, 12, Math_fround(6.0));
            $60($1_1, 230, 56, 10, 3, 0);
            $68($1_1, 262, 54, 10, Math_fround(4.0));
            $68($1_1, 286, 52, 10, Math_fround(4.0));
            $68($1_1, 318, 56, 12, Math_fround(4.0));
            $68($1_1, 344, 52, 12, Math_fround(4.0));
            $60($1_1, 116, 16, 10, 2, 0);
            $60($1_1, 86, 32, 5, 3, 0);
            $60($1_1, 238, 34, 8, 4, 0);
            $60($1_1, 360, 14, 8, 2, 0);
            $61($1_1, 1, 152, 24, 0);
            $61($1_1, 1, 70, 24, 0);
            $61($1_1, 1, 194, 78, 0);
            $61($1_1, 1, 266, 18, 0);
            $61($1_1, 1, 384, 74, 0);
            $61($1_1, 1, 342, 24, 0);
            HEAP32[$2_1 + 56 >> 2] = 126;
            HEAP32[$2_1 + 60 >> 2] = 17;
            HEAP32[$2_1 + 48 >> 2] = 370;
            HEAP32[$2_1 + 52 >> 2] = 51;
            HEAP32[$2_1 + 40 >> 2] = 310;
            HEAP32[$2_1 + 44 >> 2] = 59;
            HEAP32[$2_1 + 32 >> 2] = 232;
            HEAP32[$2_1 + 36 >> 2] = 57;
            HEAP32[$2_1 + 24 >> 2] = 128;
            HEAP32[$2_1 + 28 >> 2] = 57;
            HEAP32[$2_1 + 16 >> 2] = 16;
            HEAP32[$2_1 + 20 >> 2] = 59;
            while (1) {
             $1_1 = ($2_1 + 8 | 0) + $0_1 | 0;
             $61($2_1 + 680 | 0, 2, HEAP32[$1_1 + 8 >> 2], HEAP32[$1_1 + 12 >> 2], 420);
             $0_1 = $0_1 + 8 | 0;
             if (($0_1 | 0) != 48) {
              continue
             }
             break;
            };
            HEAP32[$2_1 + 72 >> 2] = 120;
            HEAP32[$2_1 + 76 >> 2] = 18;
            HEAP32[$2_1 + 64 >> 2] = 364;
            HEAP32[$2_1 + 68 >> 2] = 52;
            HEAP32[$2_1 + 56 >> 2] = 336;
            HEAP32[$2_1 + 60 >> 2] = 56;
            HEAP32[$2_1 + 48 >> 2] = 300;
            HEAP32[$2_1 + 52 >> 2] = 60;
            HEAP32[$2_1 + 40 >> 2] = 256;
            HEAP32[$2_1 + 44 >> 2] = 58;
            HEAP32[$2_1 + 32 >> 2] = 232;
            HEAP32[$2_1 + 36 >> 2] = 58;
            HEAP32[$2_1 + 24 >> 2] = 124;
            HEAP32[$2_1 + 28 >> 2] = 58;
            HEAP32[$2_1 + 16 >> 2] = 78;
            HEAP32[$2_1 + 20 >> 2] = 58;
            $0_1 = 0;
            while (1) {
             $1_1 = ($2_1 + 8 | 0) + $0_1 | 0;
             $55($2_1 + 680 | 0, 3, HEAP32[$1_1 + 8 >> 2], HEAP32[$1_1 + 12 >> 2], Math_fround(1.0));
             $0_1 = $0_1 + 8 | 0;
             if (($0_1 | 0) != 64) {
              continue
             }
             break;
            };
            HEAP32[$2_1 + 48 >> 2] = 384;
            HEAP32[$2_1 + 52 >> 2] = 52;
            HEAP32[$2_1 + 40 >> 2] = 310;
            HEAP32[$2_1 + 44 >> 2] = 60;
            HEAP32[$2_1 + 32 >> 2] = 278;
            HEAP32[$2_1 + 36 >> 2] = 54;
            HEAP32[$2_1 + 24 >> 2] = 190;
            HEAP32[$2_1 + 28 >> 2] = 74;
            HEAP32[$2_1 + 16 >> 2] = 98;
            HEAP32[$2_1 + 20 >> 2] = 54;
            $0_1 = 0;
            while (1) {
             $1_1 = ($2_1 + 8 | 0) + $0_1 | 0;
             $55($2_1 + 680 | 0, 10, HEAP32[$1_1 + 8 >> 2], HEAP32[$1_1 + 12 >> 2], Math_fround(-1.0));
             $0_1 = $0_1 + 8 | 0;
             if (($0_1 | 0) != 40) {
              continue
             }
             break;
            };
            HEAP32[$2_1 + 80 >> 2] = 300;
            HEAP32[$2_1 + 84 >> 2] = 24;
            HEAP32[$2_1 + 72 >> 2] = 200;
            HEAP32[$2_1 + 76 >> 2] = 26;
            HEAP32[$2_1 + 64 >> 2] = 356;
            HEAP32[$2_1 + 68 >> 2] = 38;
            HEAP32[$2_1 + 56 >> 2] = 322;
            HEAP32[$2_1 + 60 >> 2] = 46;
            HEAP32[$2_1 + 48 >> 2] = 270;
            HEAP32[$2_1 + 52 >> 2] = 42;
            HEAP32[$2_1 + 40 >> 2] = 216;
            HEAP32[$2_1 + 44 >> 2] = 50;
            HEAP32[$2_1 + 32 >> 2] = 176;
            HEAP32[$2_1 + 36 >> 2] = 46;
            HEAP32[$2_1 + 24 >> 2] = 130;
            HEAP32[$2_1 + 28 >> 2] = 40;
            HEAP32[$2_1 + 16 >> 2] = 90;
            HEAP32[$2_1 + 20 >> 2] = 44;
            $0_1 = 0;
            while (1) {
             $5_1 = $2_1 + 680 | 0;
             $4_1 = $2_1 + 8 | 0;
             $1_1 = $4_1 + $0_1 | 0;
             $55($5_1, 2, HEAP32[$1_1 + 8 >> 2], HEAP32[$1_1 + 12 >> 2], Math_fround(-1.0));
             $0_1 = $0_1 + 8 | 0;
             if (($0_1 | 0) != 72) {
              continue
             }
             break;
            };
            $0_1 = HEAP32[$2_1 + 880 >> 2];
            if (!$0_1) {
             break block23
            }
            $16_1 = HEAPF32[$2_1 + 1088 >> 2];
            $26_1 = HEAPF32[$2_1 + 1084 >> 2];
            $1_1 = HEAP32[$2_1 + 876 >> 2];
            $24_1 = HEAPF32[$1_1 + 12 >> 2];
            $14_1 = HEAPF32[$1_1 + 16 >> 2];
            $159($4_1, $5_1, 196);
            HEAP32[$2_1 + 208 >> 2] = $0_1;
            HEAP32[$2_1 + 204 >> 2] = $1_1;
            $159($2_1 + 212 | 0, $2_1 + 884 | 0, 192);
            HEAPF32[$2_1 + 416 >> 2] = $16_1;
            $16_1 = Math_fround($14_1 - $16_1);
            HEAPF32[$2_1 + 408 >> 2] = $16_1;
            HEAPF32[$2_1 + 412 >> 2] = $26_1;
            $14_1 = Math_fround(Math_fround($24_1 + Math_fround($26_1 * Math_fround(-.5))) + Math_fround(26.0));
            HEAPF32[$2_1 + 404 >> 2] = $14_1;
            $159($2_1 + 420 | 0, $2_1 + 1092 | 0, 84);
            HEAPF32[$2_1 + 508 >> 2] = $16_1;
            HEAPF32[$2_1 + 504 >> 2] = $14_1;
            $159($2_1 + 512 | 0, $2_1 + 1184 | 0, 60);
            HEAP32[$2_1 + 572 >> 2] = 0;
            $159($2_1 + 576 | 0, $2_1 + 1248 | 0, 104);
            break block13;
           }
           $135($0_1, $1_1, 1055948);
           wasm2js_trap();
          }
          $135($0_1, $4_1, 1055932);
          wasm2js_trap();
         }
         break block12;
        }
        $135($0_1 + 399 | 0, $1_1, 1056012);
        wasm2js_trap();
       }
       $135($0_1, $1_1, 1055996);
       wasm2js_trap();
      }
      $117(1, 72);
      wasm2js_trap();
     }
     $15_1 = $2_1 + 8 | 0;
     $3_1 = global$0 - 880 | 0;
     global$0 = $3_1;
     $56($3_1 + 8 | 0, 0, 384, 112);
     HEAP8[$3_1 + 668 | 0] = 1;
     HEAP32[$3_1 + 680 >> 2] = 104729;
     HEAP32[$3_1 + 584 >> 2] = 300;
     HEAP32[$3_1 + 588 >> 2] = 5400;
     block62 : {
      $0_1 = $92(83, 1);
      if ($0_1) {
       $159($0_1, 1056044, 83);
       $10($3_1 + 320 | 0, 1, 1);
       HEAP32[$3_1 + 328 >> 2] = 83;
       HEAP32[$3_1 + 324 >> 2] = $0_1;
       HEAP32[$3_1 + 320 >> 2] = 83;
       $4_1 = $3_1 + 688 | 0;
       $6_1 = global$0 - 32 | 0;
       global$0 = $6_1;
       $8($6_1 + 20 | 0, 384, 0, 4, 4);
       $0_1 = HEAP32[$6_1 + 24 >> 2];
       block24 : {
        if (HEAP32[$6_1 + 20 >> 2] != 1) {
         HEAP32[$6_1 + 16 >> 2] = 0;
         HEAP32[$6_1 + 12 >> 2] = HEAP32[$6_1 + 28 >> 2];
         HEAP32[$6_1 + 8 >> 2] = $0_1;
         $5_1 = $6_1 + 8 | 0;
         $8_1 = HEAP32[$5_1 + 8 >> 2];
         if (HEAP32[$5_1 >> 2] - $8_1 >>> 0 < 384) {
          $2($5_1, $8_1, 384, 4, 4);
          $8_1 = HEAP32[$5_1 + 8 >> 2];
         }
         $9_1 = HEAP32[$5_1 + 4 >> 2] + ($8_1 << 2) | 0;
         $0_1 = 383;
         while (1) {
          HEAP32[$9_1 >> 2] = 40;
          $9_1 = $9_1 + 4 | 0;
          $0_1 = $0_1 - 1 | 0;
          if ($0_1) {
           continue
          }
          break;
         };
         HEAP32[$9_1 >> 2] = 40;
         HEAP32[$5_1 + 8 >> 2] = $8_1 + 384;
         HEAP32[$4_1 + 8 >> 2] = HEAP32[$6_1 + 16 >> 2];
         $0_1 = HEAP32[$6_1 + 12 >> 2];
         HEAP32[$4_1 >> 2] = HEAP32[$6_1 + 8 >> 2];
         HEAP32[$4_1 + 4 >> 2] = $0_1;
         global$0 = $6_1 + 32 | 0;
         break block24;
        }
        $117($0_1, HEAP32[$6_1 + 28 >> 2]);
        wasm2js_trap();
       }
       $5_1 = HEAP32[$3_1 + 692 >> 2];
       $12_1 = HEAP32[$3_1 + 696 >> 2];
       if ($12_1) {
        $8_1 = $12_1 << 2;
        $0_1 = $5_1;
        while (1) {
         $24_1 = Math_fround($1_1 >>> 0);
         $16_1 = $158(Math_fround($24_1 * Math_fround(.10999999940395355)));
         $14_1 = $157(Math_fround($24_1 * Math_fround(.04500000178813934)));
         $14_1 = $153(Math_fround(Math_fround($157(Math_fround(Math_fround($24_1 * Math_fround(.017000000923871994)) + Math_fround(1.0))) * Math_fround(2.4000000953674316)) + Math_fround(Math_fround($16_1 * Math_fround(1.600000023841858)) + Math_fround(Math_fround($14_1 * Math_fround(3.0)) + Math_fround(40.0)))));
         if (Math_fround(Math_abs($14_1)) < Math_fround(2147483648.0)) {
          $4_1 = ~~$14_1
         } else {
          $4_1 = -2147483648
         }
         $4_1 = ($4_1 | 0) <= 34 ? 34 : $4_1;
         HEAP32[$0_1 >> 2] = ($4_1 | 0) >= 46 ? 46 : $4_1;
         $1_1 = $1_1 + 1 | 0;
         $0_1 = $0_1 + 4 | 0;
         $8_1 = $8_1 - 4 | 0;
         if ($8_1) {
          continue
         }
         break;
        };
       }
       $7_1 = $3_1 + 680 | 0;
       $77($5_1, $12_1, 38, 80, 38, 6);
       $77($5_1, $12_1, 166, 188, 38, 5);
       $77($5_1, $12_1, 198, 252, 39, 5);
       $77($5_1, $12_1, 264, 286, 41, 3);
       HEAP32[$3_1 + 708 >> 2] = 380;
       HEAP32[$3_1 + 704 >> 2] = $5_1 + ($12_1 << 2);
       HEAP32[$3_1 + 700 >> 2] = $5_1;
       $0_1 = 322;
       while (1) {
        block25 : {
         block26 : {
          if (!$0_1) {
           $0_1 = HEAP32[$3_1 + 708 >> 2];
           if (!$0_1) {
            break block25
           }
           HEAP32[$3_1 + 708 >> 2] = $0_1 - 1;
           $1_1 = HEAP32[$3_1 + 700 >> 2];
           if (($1_1 | 0) == HEAP32[$3_1 + 704 >> 2]) {
            break block25
           }
           HEAP32[$3_1 + 700 >> 2] = $1_1 + 4;
           $0_1 = 0;
           break block26;
          }
          HEAP32[$3_1 + 712 >> 2] = 0;
          $6_1 = $3_1 + 700 | 0;
          $1_1 = HEAP32[$6_1 + 8 >> 2];
          block27 : {
           if ($1_1 >>> 0 <= $0_1 >>> 0) {
            if ($1_1) {
             HEAP32[$6_1 + 8 >> 2] = 0;
             $4_1 = $1_1 - 1 | 0;
             $1_1 = HEAP32[$6_1 >> 2];
             $0_1 = HEAP32[$6_1 + 4 >> 2];
             HEAP32[$6_1 >> 2] = $4_1 >>> 0 < $0_1 - $1_1 >>> 2 >>> 0 ? (($4_1 << 2) + $1_1 | 0) + 4 | 0 : $0_1;
            }
            $1_1 = 0;
            break block27;
           }
           HEAP32[$6_1 + 8 >> 2] = $1_1 + ($0_1 ^ -1);
           $1_1 = HEAP32[$6_1 >> 2];
           $4_1 = $1_1 + ($0_1 << 2) | 0;
           $19_1 = $0_1;
           $0_1 = HEAP32[$6_1 + 4 >> 2];
           $1_1 = $19_1 >>> 0 < $0_1 - $1_1 >>> 2 >>> 0;
           HEAP32[$6_1 >> 2] = $1_1 ? $4_1 + 4 | 0 : $0_1;
           $1_1 = $1_1 ? $4_1 : 0;
          }
          if (!$1_1) {
           break block25
          }
          $0_1 = HEAP32[$3_1 + 712 >> 2];
         }
         HEAP32[$1_1 >> 2] = 27;
         continue;
        }
        break;
       };
       $0_1 = 0;
       while (1) {
        block32 : {
         block31 : {
          if (($0_1 | 0) != ($12_1 | 0)) {
           $11_1 = HEAP32[$5_1 + ($0_1 << 2) >> 2];
           if (($11_1 | 0) <= 111) {
            $10_1 = $11_1 + 7 | 0;
            $1_1 = 0;
            $6_1 = $0_1 - 382 >>> 0 < 4294966916;
            while (1) {
             $8_1 = $1_1 + $11_1 | 0;
             $9_1 = 3;
             block28 : {
              if ($6_1) {
               break block28
              }
              if (($8_1 | 0) > 109) {
               break block28
              }
              if (!$1_1) {
               $9_1 = 4;
               break block28;
              }
              if (($8_1 | 0) < ($10_1 | 0)) {
               $9_1 = 1;
               break block28;
              }
              $4_1 = HEAP32[$3_1 + 680 >> 2] + 1831565813 | 0;
              HEAP32[$3_1 + 680 >> 2] = $4_1;
              $4_1 = Math_imul($4_1 | 1, $4_1 ^ $4_1 >>> 15);
              $4_1 = Math_imul($4_1 >>> 7 ^ $4_1, $4_1 | 61) + $4_1 ^ $4_1;
              $14_1 = Math_fround(Math_fround(($4_1 >>> 14 ^ $4_1) >>> 0) * Math_fround(2.3283064365386963e-10));
              block30 : {
               block29 : {
                if (($8_1 | 0) >= 86) {
                 if (!($14_1 < Math_fround(.6200000047683716))) {
                  break block29
                 }
                 $9_1 = 2;
                 break block28;
                }
                if (!($14_1 < Math_fround(.07000000029802322))) {
                 break block30
                }
                $9_1 = 5;
                break block28;
               }
               $9_1 = $14_1 < Math_fround(.699999988079071) ? 5 : 1;
               break block28;
              }
              $9_1 = ($8_1 | 0) <= 62 ? 1 : $14_1 < Math_fround(.12999999523162842) ? 2 : 1;
             }
             $54($3_1 + 8 | 0, $0_1, $8_1, $9_1);
             $1_1 = $1_1 + 1 | 0;
             if (($11_1 + $1_1 | 0) != 112) {
              continue
             }
             break;
            };
           }
           $4_1 = $0_1 + 1 | 0;
           $1_1 = 0;
           $11_1 = $0_1 - 383 >>> 0 > 4294966913;
           while (1) {
            if (!$11_1) {
             $10_1 = $0_1 + $1_1 | 0;
             $6_1 = HEAP32[$3_1 + 112 >> 2];
             if ($10_1 >>> 0 >= $6_1 >>> 0) {
              break block31
             }
             HEAP8[(HEAP32[$3_1 + 108 >> 2] + $0_1 | 0) + $1_1 | 0] = 3;
            }
            $1_1 = $1_1 + 384 | 0;
            if (($1_1 | 0) != 43008) {
             continue
            }
            break;
           };
           break block32;
          }
          $135($12_1, $12_1, 1057584);
          wasm2js_trap();
         }
         $135($10_1, $6_1, 1057600);
         wasm2js_trap();
        }
        $0_1 = $4_1;
        if (($0_1 | 0) != 384) {
         continue
        }
        break;
       };
       $1_1 = 42624;
       block33 : {
        while (1) {
         $0_1 = HEAP32[$3_1 + 112 >> 2];
         if ($0_1 >>> 0 <= $1_1 >>> 0) {
          break block33
         }
         HEAP8[HEAP32[$3_1 + 108 >> 2] + $1_1 | 0] = 3;
         $1_1 = $1_1 + 1 | 0;
         if (($1_1 | 0) != 43008) {
          continue
         }
         break;
        };
        $1_1 = 75;
        $64($3_1 + 8 | 0, 75, 38, 46, 2);
        while (1) {
         $0_1 = $3_1 + 8 | 0;
         $54($0_1, $1_1, 47, 21);
         $1_1 = $1_1 + 1 | 0;
         if (($1_1 | 0) != 77) {
          continue
         }
         break;
        };
        $58($0_1, Math_fround(79.0), Math_fround(50.0), Math_fround(6.0), Math_fround(2.5999999046325684), 1);
        $0_1 = 48;
        while (1) {
         $1_1 = 74;
         while (1) {
          $54($3_1 + 8 | 0, $1_1, $0_1, 0);
          $1_1 = $1_1 + 1 | 0;
          if (($1_1 | 0) != 76) {
           continue
          }
          break;
         };
         $0_1 = $0_1 + 1 | 0;
         if (($0_1 | 0) != 51) {
          continue
         }
         break;
        };
        HEAP32[$3_1 + 736 >> 2] = 33;
        HEAP32[$3_1 + 740 >> 2] = 5;
        HEAP32[$3_1 + 728 >> 2] = 7;
        HEAP32[$3_1 + 732 >> 2] = 107;
        HEAP32[$3_1 + 720 >> 2] = 99;
        HEAP32[$3_1 + 724 >> 2] = 26;
        HEAP32[$3_1 + 712 >> 2] = 31;
        HEAP32[$3_1 + 716 >> 2] = 7;
        HEAP32[$3_1 + 704 >> 2] = 3;
        HEAP32[$3_1 + 708 >> 2] = 89;
        $0_1 = 0;
        block34 : {
         while (1) {
          $4_1 = ($3_1 + 700 | 0) + $0_1 | 0;
          $10_1 = HEAP32[$4_1 + 8 >> 2];
          if ($10_1 >>> 0 >= $12_1 >>> 0) {
           break block34
          }
          $6_1 = HEAP32[$4_1 + 16 >> 2];
          $1_1 = $3_1 + 8 | 0;
          $4_1 = HEAP32[$4_1 + 12 >> 2];
          $62($1_1, $10_1, $4_1 + 1 | 0, 2, HEAP32[$5_1 + ($10_1 << 2) >> 2] + ($4_1 ^ -1) | 0, 19);
          $62($1_1, ($10_1 + (($6_1 | 0) / -2 | 0) | 0) + 1 | 0, $4_1, $6_1, 1, 20);
          $0_1 = $0_1 + 12 | 0;
          if (($0_1 | 0) != 36) {
           continue
          }
          break;
         };
         HEAP32[$3_1 + 720 >> 2] = 96;
         HEAP32[$3_1 + 712 >> 2] = 85;
         HEAP32[$3_1 + 716 >> 2] = 95;
         HEAP32[$3_1 + 704 >> 2] = 4;
         HEAP32[$3_1 + 708 >> 2] = 84;
         $0_1 = $3_1 + 708 | 0;
         $1_1 = 0;
         block35 : {
          while (1) {
           $4_1 = HEAP32[$0_1 + $1_1 >> 2];
           if ($4_1 >>> 0 >= $12_1 >>> 0) {
            break block35
           }
           $54($3_1 + 8 | 0, $4_1, HEAP32[$5_1 + ($4_1 << 2) >> 2], 20);
           $1_1 = $1_1 + 4 | 0;
           if (($1_1 | 0) != 16) {
            continue
           }
           break;
          };
          if ($12_1 >>> 0 > 129) {
           $4_1 = HEAP32[$5_1 + 516 >> 2];
           if (($4_1 | 0) >= 13) {
            $0_1 = 12;
            while (1) {
             $1_1 = 127;
             while (1) {
              $54($3_1 + 8 | 0, $1_1, $0_1, 19);
              $1_1 = $1_1 + 1 | 0;
              if (($1_1 | 0) != 132) {
               continue
              }
              break;
             };
             $0_1 = $0_1 + 1 | 0;
             if (($4_1 | 0) != ($0_1 | 0)) {
              continue
             }
             break;
            };
           }
           $0_1 = $3_1 + 8 | 0;
           $53($0_1, 114, 14, 33);
           $53($0_1, 118, 10, 25);
           $53($0_1, 122, 6, 17);
           $0_1 = HEAP32[$5_1 + 504 >> 2];
           if (($0_1 | 0) >= 16) {
            $1_1 = 15;
            while (1) {
             $54($3_1 + 8 | 0, 126, $1_1, 8);
             $1_1 = $1_1 + 1 | 0;
             if (($0_1 | 0) != ($1_1 | 0)) {
              continue
             }
             break;
            };
           }
           if ($12_1 >>> 0 > 132) {
            $0_1 = HEAP32[$5_1 + 528 >> 2];
            if (($0_1 | 0) >= 16) {
             $1_1 = 15;
             while (1) {
              $54($3_1 + 8 | 0, 132, $1_1, 8);
              $1_1 = $1_1 + 1 | 0;
              if (($0_1 | 0) != ($1_1 | 0)) {
               continue
              }
              break;
             };
            }
            $1_1 = 11;
            while (1) {
             $0_1 = $3_1 + 8 | 0;
             $54($0_1, 120, $1_1, 8);
             $54($0_1, 140, $1_1, 8);
             $1_1 = $1_1 + 1 | 0;
             if (($1_1 | 0) != 14) {
              continue
             }
             break;
            };
            $1_1 = 7;
            while (1) {
             $0_1 = $3_1 + 8 | 0;
             $54($0_1, 124, $1_1, 8);
             $54($0_1, 137, $1_1, 8);
             $1_1 = $1_1 + 1 | 0;
             if (($1_1 | 0) != 10) {
              continue
             }
             break;
            };
            $0_1 = 38;
            $1_1 = 0;
            while (1) {
             $4_1 = $1_1;
             $1_1 = 169;
             while (1) {
              $54($3_1 + 8 | 0, $1_1, $0_1, 2);
              $1_1 = $1_1 + 1 | 0;
              if (($1_1 | 0) != 184) {
               continue
              }
              break;
             };
             $1_1 = 1;
             $0_1 = 39;
             if (!($4_1 & 1)) {
              continue
             }
             break;
            };
            $0_1 = 24;
            while (1) {
             $1_1 = 204;
             while (1) {
              $54($3_1 + 8 | 0, $1_1, $0_1, 24);
              $1_1 = $1_1 + 1 | 0;
              if (($1_1 | 0) != 210) {
               continue
              }
              break;
             };
             $0_1 = $0_1 + 1 | 0;
             if (($0_1 | 0) != 39) {
              continue
             }
             break;
            };
            $1_1 = 0;
            $0_1 = -16;
            while (1) {
             $62($3_1 + 8 | 0, $1_1 & 1 ? 198 : 201, HEAP32[$0_1 + 1056176 >> 2], 3, 1, 24);
             $1_1 = $1_1 + 1 | 0;
             $0_1 = $0_1 + 4 | 0;
             if ($0_1) {
              continue
             }
             break;
            };
            $1_1 = 213;
            while (1) {
             $54($3_1 + 8 | 0, $1_1, 19, 4);
             $1_1 = $1_1 + 1 | 0;
             if (($1_1 | 0) != 225) {
              continue
             }
             break;
            };
            $0_1 = 20;
            $1_1 = 0;
            while (1) {
             $4_1 = $1_1;
             $1_1 = 213;
             while (1) {
              $54($3_1 + 8 | 0, $1_1, $0_1, 1);
              $1_1 = $1_1 + 1 | 0;
              if (($1_1 | 0) != 225) {
               continue
              }
              break;
             };
             $1_1 = 1;
             $0_1 = 21;
             if (!($4_1 & 1)) {
              continue
             }
             break;
            };
            $1_1 = 215;
            while (1) {
             $54($3_1 + 8 | 0, $1_1, 22, 1);
             $1_1 = $1_1 + 1 | 0;
             if (($1_1 | 0) != 223) {
              continue
             }
             break;
            };
            $1_1 = 222;
            while (1) {
             $54($3_1 + 8 | 0, $1_1, 32, 24);
             $1_1 = $1_1 + 1 | 0;
             if (($1_1 | 0) != 241) {
              continue
             }
             break;
            };
            $1_1 = 33;
            while (1) {
             $54($3_1 + 8 | 0, 222, $1_1, 24);
             $1_1 = $1_1 + 1 | 0;
             if (($1_1 | 0) != 36) {
              continue
             }
             break;
            };
            $1_1 = 33;
            while (1) {
             $54($3_1 + 8 | 0, 240, $1_1, 24);
             $1_1 = $1_1 + 1 | 0;
             if (($1_1 | 0) != 39) {
              continue
             }
             break;
            };
            $0_1 = 33;
            while (1) {
             $1_1 = 223;
             while (1) {
              $54($3_1 + 8 | 0, $1_1, $0_1, 0);
              $1_1 = $1_1 + 1 | 0;
              if (($1_1 | 0) != 240) {
               continue
              }
              break;
             };
             $0_1 = $0_1 + 1 | 0;
             if (($0_1 | 0) != 39) {
              continue
             }
             break;
            };
            $1_1 = 36;
            while (1) {
             $54($3_1 + 8 | 0, 240, $1_1, 21);
             $1_1 = $1_1 + 1 | 0;
             if (($1_1 | 0) != 39) {
              continue
             }
             break;
            };
            $1_1 = 241;
            while (1) {
             $54($3_1 + 8 | 0, $1_1, 34, 24);
             $1_1 = $1_1 + 1 | 0;
             if (($1_1 | 0) != 251) {
              continue
             }
             break;
            };
            $1_1 = 34;
            while (1) {
             $54($3_1 + 8 | 0, 250, $1_1, 24);
             $1_1 = $1_1 + 1 | 0;
             if (($1_1 | 0) != 39) {
              continue
             }
             break;
            };
            $0_1 = 35;
            while (1) {
             $1_1 = 241;
             while (1) {
              $54($3_1 + 8 | 0, $1_1, $0_1, 0);
              $1_1 = $1_1 + 1 | 0;
              if (($1_1 | 0) != 250) {
               continue
              }
              break;
             };
             $0_1 = $0_1 + 1 | 0;
             if (($0_1 | 0) != 39) {
              continue
             }
             break;
            };
            $1_1 = 241;
            while (1) {
             $54($3_1 + 8 | 0, $1_1, 39, 24);
             $1_1 = $1_1 + 1 | 0;
             if (($1_1 | 0) != 251) {
              continue
             }
             break;
            };
            $27_1 = $3_1 + 284 | 0;
            $0_1 = HEAP32[$3_1 + 292 >> 2];
            if (($0_1 | 0) == HEAP32[$3_1 + 284 >> 2]) {
             $36($27_1)
            }
            $1_1 = HEAP32[$3_1 + 288 >> 2] + Math_imul($0_1, 20) | 0;
            HEAP8[$1_1 + 16 | 0] = 0;
            HEAP32[$1_1 + 8 >> 2] = 1133510656;
            HEAP32[$1_1 + 12 >> 2] = 1124073472;
            HEAP32[$1_1 >> 2] = 1173422080;
            HEAP32[$1_1 + 4 >> 2] = 1150025728;
            HEAP32[$3_1 + 292 >> 2] = $0_1 + 1;
            $0_1 = 268;
            while (1) {
             block36 : {
              if ($0_1 >>> 0 < $12_1 >>> 0) {
               $4_1 = HEAP32[$5_1 + ($0_1 << 2) >> 2];
               if (($4_1 | 0) > 2147483643) {
                break block36
               }
               $1_1 = 0;
               while (1) {
                $54($3_1 + 8 | 0, $0_1, $1_1 + $4_1 | 0, 11);
                $1_1 = $1_1 + 1 | 0;
                if (($1_1 | 0) != 4) {
                 continue
                }
                break;
               };
               break block36;
              }
              $135($0_1, $12_1, 1057520);
              wasm2js_trap();
             }
             $1_1 = ($0_1 | 0) == 282;
             if (!$1_1) {
              $0_1 = $1_1 ? 282 : $0_1 + 1 | 0;
              if (($0_1 | 0) <= 282) {
               continue
              }
             }
             break;
            };
            if ($12_1 >>> 0 > 321) {
             $0_1 = HEAP32[$5_1 + 1284 >> 2];
             if (($0_1 | 0) >= 28) {
              $1_1 = 27;
              while (1) {
               $54($3_1 + 8 | 0, 321, $1_1, 8);
               $1_1 = $1_1 + 1 | 0;
               if (($0_1 | 0) != ($1_1 | 0)) {
                continue
               }
               break;
              };
             }
             $1_1 = 318;
             while (1) {
              $54($3_1 + 8 | 0, $1_1, 33, 1);
              $1_1 = $1_1 + 1 | 0;
              if (($1_1 | 0) != 321) {
               continue
              }
              break;
             };
             $0_1 = 0;
             $1_1 = -64;
             while (1) {
              $62($3_1 + 8 | 0, HEAP32[$1_1 + 1056256 >> 2], HEAP32[$1_1 + 1056260 >> 2], $0_1 & 1 | 4, 1, 7);
              $0_1 = $0_1 + 1 | 0;
              $1_1 = $1_1 + 8 | 0;
              if ($1_1) {
               continue
              }
              break;
             };
             $1_1 = 58;
             while (1) {
              $54($3_1 + 8 | 0, $1_1, 15, 4);
              $1_1 = $1_1 + 1 | 0;
              if (($1_1 | 0) != 70) {
               continue
              }
              break;
             };
             $1_1 = 59;
             while (1) {
              $54($3_1 + 8 | 0, $1_1, 16, 1);
              $1_1 = $1_1 + 1 | 0;
              if (($1_1 | 0) != 69) {
               continue
              }
              break;
             };
             HEAP32[$3_1 + 736 >> 2] = 14;
             HEAP32[$3_1 + 728 >> 2] = 17;
             HEAP32[$3_1 + 732 >> 2] = 347;
             HEAP32[$3_1 + 720 >> 2] = 20;
             HEAP32[$3_1 + 724 >> 2] = 340;
             HEAP32[$3_1 + 712 >> 2] = 23;
             HEAP32[$3_1 + 716 >> 2] = 333;
             HEAP32[$3_1 + 704 >> 2] = 4;
             HEAP32[$3_1 + 708 >> 2] = 326;
             $1_1 = 0;
             while (1) {
              $0_1 = ($3_1 + 700 | 0) + $1_1 | 0;
              $62($3_1 + 8 | 0, HEAP32[$0_1 + 8 >> 2], HEAP32[$0_1 + 12 >> 2], 4, 1, 7);
              $1_1 = $1_1 + 8 | 0;
              if (($1_1 | 0) != 32) {
               continue
              }
              break;
             };
             $1_1 = 352;
             while (1) {
              $54($3_1 + 8 | 0, $1_1, 12, 4);
              $1_1 = $1_1 + 1 | 0;
              if (($1_1 | 0) != 363) {
               continue
              }
              break;
             };
             $1_1 = 353;
             while (1) {
              $54($3_1 + 8 | 0, $1_1, 13, 1);
              $1_1 = $1_1 + 1 | 0;
              if (($1_1 | 0) != 362) {
               continue
              }
              break;
             };
             $1_1 = 366;
             while (1) {
              $54($3_1 + 8 | 0, $1_1, 6, 9);
              $1_1 = $1_1 + 1 | 0;
              if (($1_1 | 0) != 372) {
               continue
              }
              break;
             };
             HEAP32[$3_1 + 744 >> 2] = 23;
             HEAP32[$3_1 + 736 >> 2] = 26;
             HEAP32[$3_1 + 740 >> 2] = 194;
             HEAP32[$3_1 + 728 >> 2] = 24;
             HEAP32[$3_1 + 732 >> 2] = 186;
             HEAP32[$3_1 + 720 >> 2] = 21;
             HEAP32[$3_1 + 724 >> 2] = 166;
             HEAP32[$3_1 + 712 >> 2] = 24;
             HEAP32[$3_1 + 716 >> 2] = 158;
             HEAP32[$3_1 + 704 >> 2] = 5;
             HEAP32[$3_1 + 708 >> 2] = 150;
             $1_1 = 0;
             while (1) {
              $0_1 = ($3_1 + 700 | 0) + $1_1 | 0;
              $62($3_1 + 8 | 0, HEAP32[$0_1 + 8 >> 2], HEAP32[$0_1 + 12 >> 2], 4, 1, 9);
              $1_1 = $1_1 + 8 | 0;
              if (($1_1 | 0) != 40) {
               continue
              }
              break;
             };
             HEAP32[$3_1 + 828 >> 2] = 1094713344;
             HEAP32[$3_1 + 832 >> 2] = 1083179008;
             HEAP32[$3_1 + 820 >> 2] = 1135280128;
             HEAP32[$3_1 + 824 >> 2] = 1113587712;
             HEAP32[$3_1 + 812 >> 2] = 1094713344;
             HEAP32[$3_1 + 816 >> 2] = 1083179008;
             HEAP32[$3_1 + 804 >> 2] = 1133576192;
             HEAP32[$3_1 + 808 >> 2] = 1113063424;
             HEAP32[$3_1 + 796 >> 2] = 1095761920;
             HEAP32[$3_1 + 800 >> 2] = 1083179008;
             HEAP32[$3_1 + 788 >> 2] = 1131741184;
             HEAP32[$3_1 + 792 >> 2] = 1113587712;
             HEAP32[$3_1 + 780 >> 2] = 1093664768;
             HEAP32[$3_1 + 784 >> 2] = 1083179008;
             HEAP32[$3_1 + 772 >> 2] = 1128529920;
             HEAP32[$3_1 + 776 >> 2] = 1113063424;
             HEAP32[$3_1 + 764 >> 2] = 1096810496;
             HEAP32[$3_1 + 768 >> 2] = 1084227584;
             HEAP32[$3_1 + 756 >> 2] = 1125384192;
             HEAP32[$3_1 + 760 >> 2] = 1113587712;
             HEAP32[$3_1 + 748 >> 2] = 1095761920;
             HEAP32[$3_1 + 752 >> 2] = 1083179008;
             HEAP32[$3_1 + 740 >> 2] = 1120927744;
             HEAP32[$3_1 + 744 >> 2] = 1112801280;
             HEAP32[$3_1 + 732 >> 2] = 1092616192;
             HEAP32[$3_1 + 736 >> 2] = 1082130432;
             HEAP32[$3_1 + 724 >> 2] = 1115947008;
             HEAP32[$3_1 + 728 >> 2] = 1113587712;
             HEAP32[$3_1 + 716 >> 2] = 1094713344;
             HEAP32[$3_1 + 720 >> 2] = 1083179008;
             HEAP32[$3_1 + 708 >> 2] = 1106247680;
             HEAP32[$3_1 + 712 >> 2] = 1113063424;
             HEAP32[$3_1 + 700 >> 2] = 0;
             HEAP32[$3_1 + 704 >> 2] = 8;
             $0_1 = 0;
             while (1) {
              $4_1 = $3_1 + 8 | 0;
              $1_1 = ($3_1 + 700 | 0) + $0_1 | 0;
              $58($4_1, HEAPF32[$1_1 + 8 >> 2], HEAPF32[$1_1 + 12 >> 2], HEAPF32[$1_1 + 16 >> 2], HEAPF32[$1_1 + 20 >> 2], 1);
              $0_1 = $0_1 + 16 | 0;
              if (($0_1 | 0) != 128) {
               continue
              }
              break;
             };
             $70($4_1, 38, 60, 57, 1);
             $70($4_1, 112, 138, 56, 1);
             $70($4_1, 204, 236, 57, 1);
             $70($4_1, 298, 334, 57, 1);
             HEAP32[$3_1 + 736 >> 2] = 56;
             HEAP32[$3_1 + 728 >> 2] = 58;
             HEAP32[$3_1 + 732 >> 2] = 300;
             HEAP32[$3_1 + 720 >> 2] = 58;
             HEAP32[$3_1 + 724 >> 2] = 236;
             HEAP32[$3_1 + 712 >> 2] = 56;
             HEAP32[$3_1 + 716 >> 2] = 140;
             HEAP32[$3_1 + 704 >> 2] = 4;
             HEAP32[$3_1 + 708 >> 2] = 34;
             $1_1 = 0;
             block37 : {
              while (1) {
               $4_1 = ($3_1 + 700 | 0) + $1_1 | 0;
               $6_1 = HEAP32[$4_1 + 8 >> 2];
               if ($6_1 >>> 0 >= $12_1 >>> 0) {
                break block37
               }
               $0_1 = $3_1 + 8 | 0;
               $64($0_1, $6_1, HEAP32[$5_1 + ($6_1 << 2) >> 2], HEAP32[$4_1 + 12 >> 2] - 1 | 0, 3);
               $1_1 = $1_1 + 8 | 0;
               if (($1_1 | 0) != 32) {
                continue
               }
               break;
              };
              $58($0_1, Math_fround(140.0), Math_fround(74.0), Math_fround(30.0), Math_fround(8.0), 1);
              $0_1 = 64;
              while (1) {
               $4_1 = $0_1;
               $0_1 = $0_1 + 1 | 0;
               $6_1 = $4_1 - 1 | 0;
               $1_1 = 109;
               while (1) {
                $5_1 = $3_1 + 8 | 0;
                $10_1 = $1_1 - 1 | 0;
                block38 : {
                 if (!($51($5_1, $10_1, $4_1) & 255)) {
                  break block38
                 }
                 block39 : {
                  if (!($51($5_1, $1_1 - 2 | 0, $4_1) & 255)) {
                   break block39
                  }
                  if (!($51($5_1, $1_1, $4_1) & 255)) {
                   break block39
                  }
                  if (!($51($5_1, $10_1, $6_1) & 255)) {
                   break block39
                  }
                  if ($51($5_1, $10_1, $0_1) & 255) {
                   break block38
                  }
                 }
                 $5_1 = HEAP32[$3_1 + 680 >> 2] + 1831565813 | 0;
                 HEAP32[$3_1 + 680 >> 2] = $5_1;
                 $5_1 = Math_imul($5_1 | 1, $5_1 ^ $5_1 >>> 15);
                 $5_1 = Math_imul($5_1 >>> 7 ^ $5_1, $5_1 | 61) + $5_1 ^ $5_1;
                 if (!(Math_fround(Math_fround(($5_1 >>> 14 ^ $5_1) >>> 0) * Math_fround(2.3283064365386963e-10)) < Math_fround(.3799999952316284))) {
                  break block38
                 }
                 $54($3_1 + 8 | 0, $10_1, $4_1, 6);
                }
                $1_1 = $1_1 + 1 | 0;
                if (($1_1 | 0) != 175) {
                 continue
                }
                break;
               };
               if (($0_1 | 0) != 84) {
                continue
               }
               break;
              };
              $1_1 = 154;
              while (1) {
               $54($3_1 + 8 | 0, $1_1, 75, 19);
               $1_1 = $1_1 + 1 | 0;
               if (($1_1 | 0) != 159) {
                continue
               }
               break;
              };
              $1_1 = 161;
              while (1) {
               $54($3_1 + 8 | 0, $1_1, 73, 19);
               $1_1 = $1_1 + 1 | 0;
               if (($1_1 | 0) != 168) {
                continue
               }
               break;
              };
              $1_1 = 118;
              while (1) {
               $0_1 = $3_1 + 8 | 0;
               $54($0_1, $1_1, 75, 19);
               $1_1 = $1_1 + 1 | 0;
               if (($1_1 | 0) != 123) {
                continue
               }
               break;
              };
              $64($0_1, 144, 59, 70, 3);
              $70($0_1, 166, 176, 80, 2);
              $70($0_1, 176, 184, 84, 2);
              $70($0_1, 184, 192, 88, 2);
              $70($0_1, 192, 200, 92, 2);
              HEAP32[$3_1 + 736 >> 2] = 85;
              HEAP32[$3_1 + 740 >> 2] = 91;
              HEAP32[$3_1 + 728 >> 2] = 87;
              HEAP32[$3_1 + 732 >> 2] = 192;
              HEAP32[$3_1 + 720 >> 2] = 184;
              HEAP32[$3_1 + 724 >> 2] = 81;
              HEAP32[$3_1 + 712 >> 2] = 77;
              HEAP32[$3_1 + 716 >> 2] = 83;
              HEAP32[$3_1 + 704 >> 2] = 3;
              HEAP32[$3_1 + 708 >> 2] = 176;
              $4_1 = $3_1 + 708 | 0;
              $9_1 = 0;
              while (1) {
               $0_1 = $4_1 + Math_imul($9_1, 12) | 0;
               $1_1 = HEAP32[$0_1 + 4 >> 2];
               $5_1 = HEAP32[$0_1 + 8 >> 2];
               block40 : {
                if (($1_1 | 0) > ($5_1 | 0)) {
                 break block40
                }
                $0_1 = HEAP32[$0_1 >> 2];
                while (1) {
                 $54($3_1 + 8 | 0, $0_1, $1_1, 8);
                 if (($1_1 | 0) >= ($5_1 | 0)) {
                  break block40
                 }
                 $1_1 = (($1_1 | 0) < ($5_1 | 0)) + $1_1 | 0;
                 if (($5_1 | 0) >= ($1_1 | 0)) {
                  continue
                 }
                 break;
                };
               }
               $9_1 = $9_1 + 1 | 0;
               if (($9_1 | 0) != 3) {
                continue
               }
               break;
              };
              $0_1 = $3_1 + 8 | 0;
              $58($0_1, Math_fround(203.0), Math_fround(97.0), Math_fround(14.0), Math_fround(5.0), 2);
              $70($0_1, 196, 200, 96, 2);
              $1_1 = 89;
              while (1) {
               $0_1 = $3_1 + 8 | 0;
               $54($0_1, 199, $1_1, 8);
               $1_1 = $1_1 + 1 | 0;
               if (($1_1 | 0) != 96) {
                continue
               }
               break;
              };
              $58($0_1, Math_fround(236.0), Math_fround(75.0), Math_fround(22.0), Math_fround(7.0), 1);
              $0_1 = 75;
              while (1) {
               $1_1 = 214;
               while (1) {
                $4_1 = $3_1 + 8 | 0;
                if (!($51($4_1, $1_1, $0_1) & 255)) {
                 $54($4_1, $1_1, $0_1, 11)
                }
                $1_1 = $1_1 + 1 | 0;
                if (($1_1 | 0) != 259) {
                 continue
                }
                break;
               };
               $0_1 = $0_1 + 1 | 0;
               if (($0_1 | 0) != 79) {
                continue
               }
               break;
              };
              $64($3_1 + 8 | 0, 250, 59, 71, 3);
              $0_1 = 65;
              while (1) {
               $1_1 = 291;
               while (1) {
                $54($3_1 + 8 | 0, $1_1, $0_1, 2);
                $1_1 = $1_1 + 1 | 0;
                if (($1_1 | 0) != 342) {
                 continue
                }
                break;
               };
               $0_1 = $0_1 + 1 | 0;
               if (($0_1 | 0) != 82) {
                continue
               }
               break;
              };
              $8_1 = 0;
              while (1) {
               $0_1 = ($8_1 << 2) + 66 | 0;
               $1_1 = 292;
               while (1) {
                $62($3_1 + 8 | 0, $1_1, $0_1, 4, 3, 0);
                $1_1 = $1_1 + 5 | 0;
                if (($1_1 | 0) != 342) {
                 continue
                }
                break;
               };
               $8_1 = $8_1 + 1 | 0;
               if (($8_1 | 0) != 4) {
                continue
               }
               break;
              };
              $4_1 = $3_1 + 844 | 0;
              $5_1 = global$0 - 32 | 0;
              global$0 = $5_1;
              $8($5_1 + 20 | 0, 40, 1, 1, 1);
              $1_1 = HEAP32[$5_1 + 24 >> 2];
              block41 : {
               if (HEAP32[$5_1 + 20 >> 2] != 1) {
                $0_1 = HEAP32[$5_1 + 28 >> 2];
                HEAP32[$4_1 + 8 >> 2] = 40;
                HEAP32[$4_1 + 4 >> 2] = $0_1;
                HEAP32[$4_1 >> 2] = $1_1;
                global$0 = $5_1 + 32 | 0;
                break block41;
               }
               $117($1_1, HEAP32[$5_1 + 28 >> 2]);
               wasm2js_trap();
              }
              block61 : {
               block59 : {
                block58 : {
                 block57 : {
                  block56 : {
                   block55 : {
                    block54 : {
                     block53 : {
                      block52 : {
                       block51 : {
                        block44 : {
                         block46 : {
                          block45 : {
                           block42 : {
                            $0_1 = $92(8, 4);
                            if ($0_1) {
                             HEAP32[$0_1 >> 2] = 0;
                             HEAP32[$0_1 + 4 >> 2] = 0;
                             HEAP32[$3_1 + 864 >> 2] = 1;
                             HEAP32[$3_1 + 860 >> 2] = $0_1;
                             HEAP32[$3_1 + 856 >> 2] = 1;
                             $12_1 = HEAP32[$3_1 + 852 >> 2];
                             if (!$12_1) {
                              break block42
                             }
                             $6_1 = HEAP32[$3_1 + 848 >> 2];
                             HEAP8[$6_1 | 0] = 1;
                             $1_1 = $0_1 + 8 | 0;
                             $4_1 = 1;
                             while (1) {
                              $17_1 = HEAP32[$1_1 - 4 >> 2];
                              $8_1 = HEAP32[$0_1 >> 2];
                              HEAP32[$3_1 + 876 >> 2] = 0;
                              HEAP32[$3_1 + 868 >> 2] = 0;
                              HEAP32[$3_1 + 872 >> 2] = 4;
                              HEAP32[$3_1 + 736 >> 2] = -1;
                              HEAP32[$3_1 + 728 >> 2] = 1;
                              HEAP32[$3_1 + 732 >> 2] = 0;
                              HEAP32[$3_1 + 720 >> 2] = 0;
                              HEAP32[$3_1 + 724 >> 2] = 0;
                              HEAP32[$3_1 + 712 >> 2] = 0;
                              HEAP32[$3_1 + 716 >> 2] = -1;
                              HEAP32[$3_1 + 704 >> 2] = 4;
                              HEAP32[$3_1 + 708 >> 2] = 1;
                              $1_1 = 0;
                              $5_1 = 4;
                              $9_1 = 0;
                              while (1) {
                               $0_1 = ($3_1 + 700 | 0) + $1_1 | 0;
                               $11_1 = $17_1 + HEAP32[$0_1 + 12 >> 2] | 0;
                               block43 : {
                                if (($11_1 | 0) > 3) {
                                 break block43
                                }
                                $10_1 = $8_1 + HEAP32[$0_1 + 8 >> 2] | 0;
                                if (($10_1 | 0) > 9) {
                                 break block43
                                }
                                if (($11_1 | $10_1) < 0) {
                                 break block43
                                }
                                $0_1 = $10_1 + Math_imul($11_1, 10) | 0;
                                if ($0_1 >>> 0 >= $12_1 >>> 0) {
                                 break block44
                                }
                                if (HEAPU8[$0_1 + $6_1 | 0]) {
                                 break block43
                                }
                                if (HEAP32[$3_1 + 868 >> 2] == ($9_1 | 0)) {
                                 $34($3_1 + 868 | 0);
                                 $5_1 = HEAP32[$3_1 + 872 >> 2];
                                }
                                $0_1 = ($9_1 << 3) + $5_1 | 0;
                                HEAP32[$0_1 + 4 >> 2] = $11_1;
                                HEAP32[$0_1 >> 2] = $10_1;
                                $9_1 = $9_1 + 1 | 0;
                                HEAP32[$3_1 + 876 >> 2] = $9_1;
                               }
                               $1_1 = $1_1 + 8 | 0;
                               if (($1_1 | 0) != 32) {
                                continue
                               }
                               break;
                              };
                              block49 : {
                               block50 : {
                                block48 : {
                                 block47 : {
                                  if ($9_1) {
                                   $1_1 = $9_1 - 1 | 0;
                                   if (($1_1 | 0) > 0) {
                                    $0_1 = HEAP32[$7_1 >> 2] + 1831565813 | 0;
                                    HEAP32[$7_1 >> 2] = $0_1;
                                    $0_1 = Math_imul($0_1 | 1, $0_1 ^ $0_1 >>> 15);
                                    $0_1 = Math_imul($0_1 >>> 7 ^ $0_1, $0_1 | 61) + $0_1 ^ $0_1;
                                    $14_1 = Math_fround(Math_floor(Math_fround(Math_fround(Math_fround(($0_1 >>> 14 ^ $0_1) >>> 0) * Math_fround(2.3283064365386963e-10)) * Math_fround($1_1 + 1 | 0))));
                                    if (Math_fround(Math_abs($14_1)) < Math_fround(2147483648.0)) {
                                     $0_1 = ~~$14_1
                                    } else {
                                     $0_1 = -2147483648
                                    }
                                   } else {
                                    $0_1 = 0
                                   }
                                   if ($0_1 >>> 0 >= $9_1 >>> 0) {
                                    break block45
                                   }
                                   $0_1 = HEAP32[$3_1 + 872 >> 2] + ($0_1 << 3) | 0;
                                   $11_1 = HEAP32[$0_1 + 4 >> 2];
                                   $10_1 = HEAP32[$0_1 >> 2];
                                   $0_1 = Math_imul($11_1, 10) + $10_1 | 0;
                                   if ($0_1 >>> 0 >= $12_1 >>> 0) {
                                    break block46
                                   }
                                   HEAP8[$0_1 + $6_1 | 0] = 1;
                                   if (($11_1 | 0) == ($17_1 | 0)) {
                                    break block47
                                   }
                                   $5_1 = Math_imul($8_1, 5) + 293 | 0;
                                   $0_1 = (($11_1 | 0) < ($17_1 | 0) ? $11_1 : $17_1) << 2;
                                   $62($3_1 + 8 | 0, $5_1, $0_1 + 69 | 0, 2, 1, 0);
                                   $1_1 = $0_1 + 73 | 0;
                                   $0_1 = $0_1 + 66 | 0;
                                   if (($1_1 | 0) <= ($0_1 | 0)) {
                                    break block48
                                   }
                                   $1_1 = 0;
                                   while (1) {
                                    $54($3_1 + 8 | 0, $5_1, $0_1 + $1_1 | 0, 8);
                                    $1_1 = $1_1 + 1 | 0;
                                    if (($1_1 | 0) != 7) {
                                     continue
                                    }
                                    break;
                                   };
                                   break block48;
                                  }
                                  $4_1 = $4_1 - 1 | 0;
                                  HEAP32[$3_1 + 864 >> 2] = $4_1;
                                  $10($3_1 + 868 | 0, 4, 8);
                                  if (!$4_1) {
                                   break block49
                                  }
                                  $1_1 = HEAP32[$3_1 + 860 >> 2] + ($4_1 << 3) | 0;
                                  break block50;
                                 }
                                 $62($3_1 + 8 | 0, Math_imul(($8_1 | 0) < ($10_1 | 0) ? $10_1 : $8_1, 5) + 291 | 0, ($17_1 << 2) + 66 | 0, 1, 3, 0);
                                }
                                if (HEAP32[$3_1 + 856 >> 2] == ($4_1 | 0)) {
                                 $34($3_1 + 856 | 0)
                                }
                                $1_1 = HEAP32[$3_1 + 860 >> 2];
                                $0_1 = $1_1 + ($4_1 << 3) | 0;
                                HEAP32[$0_1 + 4 >> 2] = $11_1;
                                HEAP32[$0_1 >> 2] = $10_1;
                                $4_1 = $4_1 + 1 | 0;
                                HEAP32[$3_1 + 864 >> 2] = $4_1;
                                $10($3_1 + 868 | 0, 4, 8);
                                if (!$4_1) {
                                 break block49
                                }
                                $1_1 = $1_1 + ($4_1 << 3) | 0;
                               }
                               $0_1 = $1_1 - 8 | 0;
                               if ($0_1) {
                                continue
                               }
                              }
                              break;
                             };
                             $10($3_1 + 856 | 0, 4, 8);
                             $10($3_1 + 844 | 0, 1, 1);
                             $64($3_1 + 8 | 0, 293, 57, 65, 2);
                             $1_1 = 74;
                             while (1) {
                              $54($3_1 + 8 | 0, 341, $1_1, 21);
                              $1_1 = $1_1 + 1 | 0;
                              if (($1_1 | 0) != 77) {
                               continue
                              }
                              break;
                             };
                             $1_1 = 342;
                             while (1) {
                              $54($3_1 + 8 | 0, $1_1, 73, 2);
                              $1_1 = $1_1 + 1 | 0;
                              if (($1_1 | 0) != 349) {
                               continue
                              }
                              break;
                             };
                             $0_1 = 74;
                             while (1) {
                              $1_1 = 342;
                              while (1) {
                               $54($3_1 + 8 | 0, $1_1, $0_1, 0);
                               $1_1 = $1_1 + 1 | 0;
                               if (($1_1 | 0) != 348) {
                                continue
                               }
                               break;
                              };
                              $0_1 = $0_1 + 1 | 0;
                              if (($0_1 | 0) != 77) {
                               continue
                              }
                              break;
                             };
                             $1_1 = 342;
                             while (1) {
                              $54($3_1 + 8 | 0, $1_1, 77, 2);
                              $1_1 = $1_1 + 1 | 0;
                              if (($1_1 | 0) != 349) {
                               continue
                              }
                              break;
                             };
                             $1_1 = 74;
                             while (1) {
                              $54($3_1 + 8 | 0, 348, $1_1, 2);
                              $1_1 = $1_1 + 1 | 0;
                              if (($1_1 | 0) != 77) {
                               continue
                              }
                              break;
                             };
                             $0_1 = HEAP32[$3_1 + 292 >> 2];
                             if (($0_1 | 0) == HEAP32[$3_1 + 284 >> 2]) {
                              $36($27_1)
                             }
                             $1_1 = HEAP32[$3_1 + 288 >> 2] + Math_imul($0_1, 20) | 0;
                             HEAP8[$1_1 + 16 | 0] = 0;
                             HEAP32[$1_1 + 8 >> 2] = 1128267776;
                             HEAP32[$1_1 + 12 >> 2] = 1119879168;
                             HEAP32[$1_1 >> 2] = 1177223168;
                             HEAP32[$1_1 + 4 >> 2] = 1158938624;
                             HEAP32[$3_1 + 292 >> 2] = $0_1 + 1;
                             $0_1 = $3_1 + 8 | 0;
                             $59($0_1, Math_fround(122.0), Math_fround(93.0), Math_fround(11.0), Math_fround(5.5), 2);
                             $58($0_1, Math_fround(122.0), Math_fround(93.0), Math_fround(8.0), Math_fround(3.200000047683716), 2);
                             $0_1 = HEAP32[$3_1 + 292 >> 2];
                             if (($0_1 | 0) == HEAP32[$3_1 + 284 >> 2]) {
                              $36($27_1)
                             }
                             $1_1 = HEAP32[$3_1 + 288 >> 2] + Math_imul($0_1, 20) | 0;
                             HEAP8[$1_1 + 16 | 0] = 0;
                             HEAP32[$1_1 + 8 >> 2] = 1138753536;
                             HEAP32[$1_1 + 12 >> 2] = 1124073472;
                             HEAP32[$1_1 >> 2] = 1164312576;
                             HEAP32[$1_1 + 4 >> 2] = 1161166848;
                             HEAP32[$3_1 + 292 >> 2] = $0_1 + 1;
                             $1_1 = 84;
                             while (1) {
                              $54($3_1 + 8 | 0, 122, $1_1, 6);
                              $1_1 = $1_1 + 1 | 0;
                              if (($1_1 | 0) != 88) {
                               continue
                              }
                              break;
                             };
                             $1_1 = HEAP32[$3_1 + 692 >> 2];
                             $11_1 = HEAP32[$3_1 + 696 >> 2];
                             if ($11_1) {
                              $0_1 = $11_1 << 2;
                              $9_1 = 0;
                              $8_1 = 0;
                              $4_1 = $1_1;
                              while (1) {
                               $5_1 = HEAP32[$3_1 + 160 >> 2];
                               if ($5_1 >>> 0 <= $8_1 >>> 0) {
                                break block51
                               }
                               HEAP16[HEAP32[$3_1 + 156 >> 2] + $9_1 >> 1] = HEAP32[$4_1 >> 2];
                               $9_1 = $9_1 + 2 | 0;
                               $4_1 = $4_1 + 4 | 0;
                               $8_1 = $8_1 + 1 | 0;
                               $0_1 = $0_1 - 4 | 0;
                               if ($0_1) {
                                continue
                               }
                               break;
                              };
                             }
                             $0_1 = $3_1 + 8 | 0;
                             $67($0_1, 44, 38, 1056256, 11, 2);
                             $67($0_1, 176, 38, 1056267, 13, 2);
                             $67($0_1, 130, 6, 1056280, 15, 19);
                             $67($0_1, 104, 55, 1056295, 19, 1);
                             $67($0_1, 128, 78, 1056314, 15, 1);
                             $67($0_1, 203, 100, 1056329, 13, 2);
                             $67($0_1, 340, 27, 1056342, 15, 4);
                             if ($11_1 >>> 0 <= 292) {
                              break block52
                             }
                             $67($0_1, 292, HEAP32[$1_1 + 1168 >> 2], 1056376, 11, 4);
                             if (HEAPU32[$3_1 + 208 >> 2] >= 2) {
                              $0_1 = HEAP32[$3_1 + 204 >> 2];
                              $4_1 = HEAP32[$0_1 + 36 >> 2];
                              $0_1 = HEAP32[$0_1 + 40 >> 2];
                              HEAP32[$3_1 + 564 >> 2] = $4_1;
                              HEAP32[$3_1 + 568 >> 2] = $0_1;
                             }
                             HEAP32[$3_1 + 76 >> 2] = 0;
                             HEAP32[$3_1 + 68 >> 2] = 1150353408;
                             HEAP32[$3_1 + 72 >> 2] = 16842753;
                             HEAP32[$3_1 + 60 >> 2] = 0;
                             HEAP32[$3_1 + 64 >> 2] = 1169137664;
                             HEAP32[$3_1 + 52 >> 2] = 14;
                             HEAP32[$3_1 + 56 >> 2] = 0;
                             HEAP32[$3_1 + 44 >> 2] = 0;
                             HEAP32[$3_1 + 48 >> 2] = 14;
                             HEAP32[$3_1 + 36 >> 2] = 1113587712;
                             HEAP32[$3_1 + 40 >> 2] = 1070386381;
                             HEAP32[$3_1 + 28 >> 2] = 1150353408;
                             HEAP32[$3_1 + 32 >> 2] = 1113587712;
                             HEAP32[$3_1 + 20 >> 2] = 16;
                             HEAP32[$3_1 + 24 >> 2] = 1169137664;
                             HEAP32[$3_1 + 16 >> 2] = 1056387;
                             $0_1 = $3_1 + 8 | 0;
                             $57($0_1, 0, 1056676, 12, 51, 38, 1056636, 5, 4, 0);
                             $57($0_1, 2, 1056780, 13, 59, 38, 1056732, 1, 1056740, 5);
                             $57($0_1, 1, 1056996, 4, 67, 38, 1056964, 4, 4, 0);
                             $57($0_1, 5, 1057208, 9, 98, $52($0_1, 98, 53), 1057176, 4, 4, 0);
                             $4_1 = $3_1 + 296 | 0;
                             $5_1 = HEAP32[$3_1 + 304 >> 2];
                             if (($5_1 | 0) == HEAP32[$3_1 + 296 >> 2]) {
                              $17($4_1)
                             }
                             $0_1 = HEAP32[$3_1 + 300 >> 2] + Math_imul($5_1, 12) | 0;
                             HEAP8[$0_1 + 8 | 0] = 3;
                             HEAP32[$0_1 >> 2] = 1151467520;
                             HEAP32[$0_1 + 4 >> 2] = 1150812160;
                             $0_1 = $5_1 + 1 | 0;
                             HEAP32[$3_1 + 304 >> 2] = $0_1;
                             if (($0_1 | 0) == HEAP32[$3_1 + 296 >> 2]) {
                              $17($4_1)
                             }
                             $0_1 = HEAP32[$3_1 + 300 >> 2] + Math_imul($0_1, 12) | 0;
                             HEAP8[$0_1 + 8 | 0] = 2;
                             HEAP32[$0_1 >> 2] = 1153302528;
                             HEAP32[$0_1 + 4 >> 2] = 1150812160;
                             $0_1 = $5_1 + 2 | 0;
                             HEAP32[$3_1 + 304 >> 2] = $0_1;
                             if (($0_1 | 0) == HEAP32[$3_1 + 296 >> 2]) {
                              $17($4_1)
                             }
                             $0_1 = HEAP32[$3_1 + 300 >> 2] + Math_imul($0_1, 12) | 0;
                             HEAP8[$0_1 + 8 | 0] = 0;
                             HEAP32[$0_1 >> 2] = 1155137536;
                             HEAP32[$0_1 + 4 >> 2] = 1150812160;
                             $0_1 = $5_1 + 3 | 0;
                             HEAP32[$3_1 + 304 >> 2] = $0_1;
                             if (($0_1 | 0) == HEAP32[$3_1 + 296 >> 2]) {
                              $17($4_1)
                             }
                             $0_1 = HEAP32[$3_1 + 300 >> 2] + Math_imul($0_1, 12) | 0;
                             HEAP8[$0_1 + 8 | 0] = 16;
                             HEAP32[$0_1 >> 2] = 1156710400;
                             HEAP32[$0_1 + 4 >> 2] = 1150812160;
                             $0_1 = $5_1 + 4 | 0;
                             HEAP32[$3_1 + 304 >> 2] = $0_1;
                             if (($0_1 | 0) == HEAP32[$3_1 + 296 >> 2]) {
                              $17($4_1)
                             }
                             $0_1 = HEAP32[$3_1 + 300 >> 2] + Math_imul($0_1, 12) | 0;
                             HEAP8[$0_1 + 8 | 0] = 1;
                             HEAP32[$0_1 >> 2] = 1158479872;
                             HEAP32[$0_1 + 4 >> 2] = 1150812160;
                             $0_1 = $5_1 + 5 | 0;
                             HEAP32[$3_1 + 304 >> 2] = $0_1;
                             if (($0_1 | 0) == HEAP32[$3_1 + 296 >> 2]) {
                              $17($4_1)
                             }
                             $0_1 = HEAP32[$3_1 + 300 >> 2] + Math_imul($0_1, 12) | 0;
                             HEAP8[$0_1 + 8 | 0] = 2;
                             HEAP32[$0_1 >> 2] = 1157693440;
                             HEAP32[$0_1 + 4 >> 2] = 1150812160;
                             $0_1 = $5_1 + 6 | 0;
                             HEAP32[$3_1 + 304 >> 2] = $0_1;
                             if (($0_1 | 0) == HEAP32[$3_1 + 296 >> 2]) {
                              $17($4_1)
                             }
                             $0_1 = HEAP32[$3_1 + 300 >> 2] + Math_imul($0_1, 12) | 0;
                             HEAP8[$0_1 + 8 | 0] = 6;
                             HEAP32[$0_1 >> 2] = 1158873088;
                             HEAP32[$0_1 + 4 >> 2] = 1150812160;
                             $0_1 = $5_1 + 7 | 0;
                             HEAP32[$3_1 + 304 >> 2] = $0_1;
                             if (($0_1 | 0) == HEAP32[$3_1 + 296 >> 2]) {
                              $17($4_1)
                             }
                             $0_1 = HEAP32[$3_1 + 300 >> 2] + Math_imul($0_1, 12) | 0;
                             HEAP8[$0_1 + 8 | 0] = 4;
                             HEAP32[$0_1 >> 2] = 1159528448;
                             HEAP32[$0_1 + 4 >> 2] = 1150812160;
                             $0_1 = $5_1 + 8 | 0;
                             HEAP32[$3_1 + 304 >> 2] = $0_1;
                             if (($0_1 | 0) == HEAP32[$3_1 + 296 >> 2]) {
                              $17($4_1)
                             }
                             $0_1 = HEAP32[$3_1 + 300 >> 2] + Math_imul($0_1, 12) | 0;
                             HEAP8[$0_1 + 8 | 0] = 15;
                             HEAP32[$0_1 >> 2] = 1153826816;
                             HEAP32[$0_1 + 4 >> 2] = 1150812160;
                             $0_1 = $5_1 + 9 | 0;
                             HEAP32[$3_1 + 304 >> 2] = $0_1;
                             if (($0_1 | 0) == HEAP32[$3_1 + 296 >> 2]) {
                              $17($4_1)
                             }
                             $0_1 = HEAP32[$3_1 + 300 >> 2] + Math_imul($0_1, 12) | 0;
                             HEAP8[$0_1 + 8 | 0] = 15;
                             HEAP32[$0_1 >> 2] = 1157955584;
                             HEAP32[$0_1 + 4 >> 2] = 1150812160;
                             $0_1 = $5_1 + 10 | 0;
                             HEAP32[$3_1 + 304 >> 2] = $0_1;
                             if (($0_1 | 0) == HEAP32[$3_1 + 296 >> 2]) {
                              $17($4_1)
                             }
                             $0_1 = HEAP32[$3_1 + 300 >> 2] + Math_imul($0_1, 12) | 0;
                             HEAP8[$0_1 + 8 | 0] = 17;
                             HEAP32[$0_1 >> 2] = 1168736256;
                             HEAP32[$0_1 + 4 >> 2] = 1150812160;
                             $0_1 = $5_1 + 11 | 0;
                             HEAP32[$3_1 + 304 >> 2] = $0_1;
                             if (($0_1 | 0) == HEAP32[$3_1 + 296 >> 2]) {
                              $17($4_1)
                             }
                             $0_1 = HEAP32[$3_1 + 300 >> 2] + Math_imul($0_1, 12) | 0;
                             HEAP8[$0_1 + 8 | 0] = 17;
                             HEAP32[$0_1 >> 2] = 1169653760;
                             HEAP32[$0_1 + 4 >> 2] = 1150812160;
                             $0_1 = $5_1 + 12 | 0;
                             HEAP32[$3_1 + 304 >> 2] = $0_1;
                             if (($0_1 | 0) == HEAP32[$3_1 + 296 >> 2]) {
                              $17($4_1)
                             }
                             $0_1 = HEAP32[$3_1 + 300 >> 2] + Math_imul($0_1, 12) | 0;
                             HEAP8[$0_1 + 8 | 0] = 13;
                             HEAP32[$0_1 >> 2] = 1168932864;
                             HEAP32[$0_1 + 4 >> 2] = 1150812160;
                             HEAP32[$3_1 + 304 >> 2] = $5_1 + 13;
                             HEAP32[$3_1 + 840 >> 2] = 108;
                             HEAP8[$3_1 + 836 | 0] = 16;
                             HEAP32[$3_1 + 832 >> 2] = 360;
                             HEAP8[$3_1 + 828 | 0] = 7;
                             HEAP32[$3_1 + 824 >> 2] = 345;
                             HEAP8[$3_1 + 820 | 0] = 14;
                             HEAP32[$3_1 + 816 >> 2] = 160;
                             HEAP8[$3_1 + 812 | 0] = 15;
                             HEAP32[$3_1 + 808 >> 2] = 152;
                             HEAP8[$3_1 + 804 | 0] = 8;
                             HEAP32[$3_1 + 800 >> 2] = 8;
                             HEAP8[$3_1 + 796 | 0] = 7;
                             HEAP32[$3_1 + 792 >> 2] = 18;
                             HEAP8[$3_1 + 788 | 0] = 15;
                             HEAP32[$3_1 + 784 >> 2] = 314;
                             HEAP8[$3_1 + 780 | 0] = 7;
                             HEAP32[$3_1 + 776 >> 2] = 306;
                             HEAP8[$3_1 + 772 | 0] = 8;
                             HEAP32[$3_1 + 768 >> 2] = 297;
                             HEAP8[$3_1 + 764 | 0] = 7;
                             HEAP32[$3_1 + 760 >> 2] = 288;
                             HEAP8[$3_1 + 756 | 0] = 8;
                             HEAP32[$3_1 + 752 >> 2] = 266;
                             HEAP8[$3_1 + 748 | 0] = 7;
                             HEAP32[$3_1 + 744 >> 2] = 262;
                             HEAP8[$3_1 + 740 | 0] = 8;
                             HEAP32[$3_1 + 736 >> 2] = 254;
                             HEAP8[$3_1 + 732 | 0] = 13;
                             HEAP32[$3_1 + 728 >> 2] = 228;
                             HEAP8[$3_1 + 724 | 0] = 14;
                             HEAP32[$3_1 + 720 >> 2] = 198;
                             HEAP8[$3_1 + 716 | 0] = 17;
                             HEAP32[$3_1 + 712 >> 2] = 216;
                             HEAP8[$3_1 + 708 | 0] = 17;
                             HEAP32[$3_1 + 700 >> 2] = 0;
                             HEAP32[$3_1 + 704 >> 2] = 17;
                             $8_1 = 0;
                             while (1) {
                              $6_1 = $3_1 + 700 | 0;
                              $0_1 = $6_1 + $8_1 | 0;
                              $10_1 = HEAP32[$0_1 + 12 >> 2];
                              if ($10_1 >>> 0 >= $11_1 >>> 0) {
                               break block53
                              }
                              $4_1 = HEAPU8[$0_1 + 8 | 0];
                              $0_1 = HEAP32[$1_1 + ($10_1 << 2) >> 2];
                              $7_1 = $3_1 + 8 | 0;
                              $5_1 = HEAP32[$7_1 + 296 >> 2];
                              if (($5_1 | 0) == HEAP32[$7_1 + 288 >> 2]) {
                               $17($7_1 + 288 | 0)
                              }
                              HEAP32[$7_1 + 296 >> 2] = $5_1 + 1;
                              $5_1 = HEAP32[$7_1 + 292 >> 2] + Math_imul($5_1, 12) | 0;
                              HEAP8[$5_1 + 8 | 0] = $4_1;
                              HEAPF32[$5_1 + 4 >> 2] = Math_fround($0_1 | 0) * Math_fround(32.0);
                              HEAPF32[$5_1 >> 2] = Math_fround(Math_fround($10_1 | 0) * Math_fround(32.0)) + Math_fround(16.0);
                              $8_1 = $8_1 + 8 | 0;
                              if (($8_1 | 0) != 136) {
                               continue
                              }
                              break;
                             };
                             $4_1 = HEAP32[$1_1 + 112 >> 2];
                             HEAP32[$3_1 + 748 >> 2] = 85;
                             HEAP32[$3_1 + 740 >> 2] = 78;
                             HEAP32[$3_1 + 744 >> 2] = 34;
                             HEAP32[$3_1 + 732 >> 2] = 62;
                             HEAP32[$3_1 + 736 >> 2] = 35;
                             HEAP32[$3_1 + 724 >> 2] = 50;
                             HEAP32[$3_1 + 728 >> 2] = 35;
                             HEAP32[$3_1 + 716 >> 2] = 36;
                             HEAP32[$3_1 + 708 >> 2] = 20;
                             HEAP32[$3_1 + 700 >> 2] = 14;
                             $0_1 = HEAP32[$1_1 + 56 >> 2];
                             HEAP32[$3_1 + 772 >> 2] = 112;
                             HEAP32[$3_1 + 764 >> 2] = 103;
                             HEAP32[$3_1 + 756 >> 2] = 95;
                             HEAP32[$3_1 + 776 >> 2] = HEAP32[$1_1 + 448 >> 2] - 3;
                             HEAP32[$3_1 + 768 >> 2] = HEAP32[$1_1 + 412 >> 2] - 3;
                             HEAP32[$3_1 + 760 >> 2] = HEAP32[$1_1 + 380 >> 2] - 6;
                             HEAP32[$3_1 + 752 >> 2] = HEAP32[$1_1 + 340 >> 2] - 6;
                             HEAP32[$3_1 + 720 >> 2] = HEAP32[$1_1 + 144 >> 2] - 2;
                             HEAP32[$3_1 + 712 >> 2] = HEAP32[$1_1 + 80 >> 2] - 6;
                             HEAP32[$3_1 + 704 >> 2] = $0_1 - 3;
                             $65($7_1, 1057217, 21, 28, $4_1, $6_1, 10, 30);
                             $0_1 = HEAP32[$1_1 + 464 >> 2];
                             HEAP32[$3_1 + 748 >> 2] = 130;
                             HEAP32[$3_1 + 752 >> 2] = 3;
                             HEAP32[$3_1 + 740 >> 2] = 138;
                             HEAP32[$3_1 + 744 >> 2] = 8;
                             HEAP32[$3_1 + 732 >> 2] = 120;
                             HEAP32[$3_1 + 736 >> 2] = 12;
                             HEAP32[$3_1 + 724 >> 2] = 132;
                             HEAP32[$3_1 + 728 >> 2] = 17;
                             HEAP32[$3_1 + 716 >> 2] = 126;
                             HEAP32[$3_1 + 720 >> 2] = 22;
                             HEAP32[$3_1 + 708 >> 2] = 126;
                             HEAP32[$3_1 + 712 >> 2] = 30;
                             HEAP32[$3_1 + 700 >> 2] = 124;
                             HEAP32[$3_1 + 704 >> 2] = HEAP32[$1_1 + 496 >> 2] - 3;
                             $65($7_1, 1057238, 18, 116, $0_1, $6_1, 7, 32);
                             $69($7_1, 30, 55, 1057256, 11);
                             $69($7_1, 136, 3, 1057267, 23);
                             $69($7_1, 246, 37, 1057290, 26);
                             $69($7_1, 236, 77, 1057316, 27);
                             $69($7_1, 165, 71, 1057343, 29);
                             $69($7_1, 357, 10, 1057372, 19);
                             $61($7_1, 6, 152, 57, 0);
                             $61($7_1, 7, 150, 76, 0);
                             $61($7_1, 4, 369, 4, 0);
                             $61($7_1, 4, 122, 94, 0);
                             $61($7_1, 4, 318, 75, 0);
                             $63($7_1, 99, 26, 0, 15, 0);
                             $63($7_1, 244, 39, 1, $3_1, 1);
                             $63($7_1, 252, 58, 0, 12, 0);
                             $63($7_1, 275, HEAP32[$1_1 + 1100 >> 2] + 4 | 0, 2, 4, 0);
                             $63($7_1, 118, 95, 0, 30, 1);
                             $63($7_1, 220, 19, 0, 18, 0);
                             $63($7_1, 345, 77, 1, $3_1, 1);
                             $63($7_1, 80, 51, 0, 14, 1);
                             $63($7_1, 63, 15, 0, 20, 0);
                             $0_1 = HEAP32[$3_1 + 292 >> 2];
                             if (($0_1 | 0) == HEAP32[$3_1 + 284 >> 2]) {
                              $36($27_1)
                             }
                             $4_1 = HEAP32[$3_1 + 288 >> 2] + Math_imul($0_1, 20) | 0;
                             HEAP8[$4_1 + 16 | 0] = 0;
                             HEAP32[$4_1 + 8 >> 2] = 1136656384;
                             HEAP32[$4_1 + 12 >> 2] = 1124073472;
                             HEAP32[$4_1 >> 2] = 1158938624;
                             HEAP32[$4_1 + 4 >> 2] = 1153433600;
                             HEAP32[$3_1 + 292 >> 2] = $0_1 + 1;
                             $8_1 = 8;
                             $0_1 = $3_1 + 8 | 0;
                             $68($0_1, 8, HEAP32[$1_1 + 40 >> 2] - 2 | 0, 9, Math_fround(3.0));
                             $68($0_1, 40, 36, 10, Math_fround(1.5));
                             $60($0_1, 86, 29, 6, 1, 0);
                             $60($0_1, 97, 24, 5, 1, 0);
                             $68($0_1, 150, HEAP32[$1_1 + 600 >> 2] - 2 | 0, 12, Math_fround(4.0));
                             $60($0_1, 169, 35, 14, 1, 0);
                             $68($0_1, 256, HEAP32[$1_1 + 1024 >> 2] - 2 | 0, 10, Math_fround(3.0));
                             $60($0_1, 270, HEAP32[$1_1 + 1088 >> 2] + 2 | 0, 10, 1, 0);
                             if ($11_1 >>> 0 <= 300) {
                              break block54
                             }
                             $68($0_1, 300, HEAP32[$1_1 + 1200 >> 2] - 2 | 0, 14, Math_fround(4.0));
                             $60($0_1, 330, 25, 8, 2, 0);
                             $60($0_1, 20, 55, 6, 2, 0);
                             $60($0_1, 60, 55, 6, 2, 0);
                             $60($0_1, 186, 55, 8, 2, 0);
                             $60($0_1, 282, 54, 8, 2, 0);
                             $60($0_1, 120, 76, 12, 3, 0);
                             $60($0_1, 216, 72, 10, 4, 0);
                             $60($0_1, 118, 13, 8, 4, 0);
                             $60($0_1, 124, 9, 6, 3, 0);
                             $60($0_1, 28, 26, 6, 4, -1);
                             $61($0_1, 1, 64, 14, 0);
                             $61($0_1, 1, 207, 23, 0);
                             $61($0_1, 1, 228, 78, 0);
                             $61($0_1, 1, 297, 67, 0);
                             $61($0_1, 1, 340, 79, 0);
                             $61($0_1, 1, 210, 98, 0);
                             $61($0_1, 1, 370, 25, 0);
                             HEAP32[$3_1 + 720 >> 2] = 262;
                             HEAP32[$3_1 + 724 >> 2] = 336;
                             HEAP32[$3_1 + 712 >> 2] = 110;
                             HEAP32[$3_1 + 716 >> 2] = 178;
                             HEAP32[$3_1 + 704 >> 2] = 5;
                             HEAP32[$3_1 + 708 >> 2] = 48;
                             while (1) {
                              $4_1 = HEAP32[($3_1 + 700 | 0) + $8_1 >> 2];
                              if ($4_1 >>> 0 >= $11_1 >>> 0) {
                               break block55
                              }
                              $0_1 = $3_1 + 8 | 0;
                              $61($0_1, 2, $4_1, HEAP32[$1_1 + ($4_1 << 2) >> 2] - 1 | 0, 420);
                              $8_1 = $8_1 + 4 | 0;
                              if (($8_1 | 0) != 28) {
                               continue
                              }
                              break;
                             };
                             $61($0_1, 2, 108, 54, 420);
                             $61($0_1, 2, 132, 77, 420);
                             HEAP32[$3_1 + 720 >> 2] = 290;
                             HEAP32[$3_1 + 724 >> 2] = 350;
                             HEAP32[$3_1 + 712 >> 2] = 118;
                             HEAP32[$3_1 + 716 >> 2] = 196;
                             HEAP32[$3_1 + 704 >> 2] = 5;
                             HEAP32[$3_1 + 708 >> 2] = 42;
                             $8_1 = 8;
                             while (1) {
                              $4_1 = HEAP32[($3_1 + 700 | 0) + $8_1 >> 2];
                              if ($4_1 >>> 0 >= $11_1 >>> 0) {
                               break block56
                              }
                              $0_1 = $3_1 + 8 | 0;
                              $61($0_1, 3, $4_1, HEAP32[$1_1 + ($4_1 << 2) >> 2] - 1 | 0, 300);
                              $8_1 = $8_1 + 4 | 0;
                              if (($8_1 | 0) != 28) {
                               continue
                              }
                              break;
                             };
                             $61($0_1, 3, 100, 54, 300);
                             $61($0_1, 3, 206, 98, 300);
                             HEAP32[$3_1 + 720 >> 2] = 258;
                             HEAP32[$3_1 + 724 >> 2] = 312;
                             HEAP32[$3_1 + 712 >> 2] = 112;
                             HEAP32[$3_1 + 716 >> 2] = 160;
                             HEAP32[$3_1 + 704 >> 2] = 5;
                             HEAP32[$3_1 + 708 >> 2] = 14;
                             $8_1 = 8;
                             while (1) {
                              $6_1 = HEAP32[($3_1 + 700 | 0) + $8_1 >> 2];
                              if ($6_1 >>> 0 >= $11_1 >>> 0) {
                               break block57
                              }
                              $10_1 = $3_1 + 8 | 0;
                              $4_1 = HEAP32[$1_1 + ($6_1 << 2) >> 2];
                              $62($10_1, $6_1 - 1 | 0, $4_1 - 3 | 0, 3, 3, 0);
                              $0_1 = HEAP32[$10_1 + 612 >> 2];
                              HEAP32[$10_1 + 612 >> 2] = $0_1 + 1;
                              $5_1 = HEAP32[$10_1 + 236 >> 2];
                              if (($5_1 | 0) == HEAP32[$10_1 + 228 >> 2]) {
                               $17($10_1 + 228 | 0)
                              }
                              HEAP32[$10_1 + 236 >> 2] = $5_1 + 1;
                              $5_1 = HEAP32[$10_1 + 232 >> 2] + Math_imul($5_1, 12) | 0;
                              HEAPF32[$5_1 + 8 >> 2] = Math_fround($4_1 | 0) * Math_fround(32.0);
                              HEAP32[$5_1 >> 2] = $0_1;
                              HEAPF32[$5_1 + 4 >> 2] = Math_fround(Math_fround($6_1 | 0) * Math_fround(32.0)) + Math_fround(16.0);
                              $8_1 = $8_1 + 4 | 0;
                              if (($8_1 | 0) != 28) {
                               continue
                              }
                              break;
                             };
                             HEAP32[$3_1 + 756 >> 2] = 306;
                             HEAP32[$3_1 + 760 >> 2] = 1065353216;
                             HEAP32[$3_1 + 748 >> 2] = 262;
                             HEAP32[$3_1 + 752 >> 2] = -1082130432;
                             HEAP32[$3_1 + 740 >> 2] = 196;
                             HEAP32[$3_1 + 744 >> 2] = 1065353216;
                             HEAP32[$3_1 + 732 >> 2] = 158;
                             HEAP32[$3_1 + 736 >> 2] = -1082130432;
                             HEAP32[$3_1 + 724 >> 2] = 112;
                             HEAP32[$3_1 + 728 >> 2] = 1065353216;
                             HEAP32[$3_1 + 716 >> 2] = 90;
                             HEAP32[$3_1 + 720 >> 2] = -1082130432;
                             HEAP32[$3_1 + 708 >> 2] = 20;
                             HEAP32[$3_1 + 712 >> 2] = 1065353216;
                             $8_1 = 0;
                             while (1) {
                              $0_1 = ($3_1 + 700 | 0) + $8_1 | 0;
                              $4_1 = HEAP32[$0_1 + 8 >> 2];
                              if ($4_1 >>> 0 >= $11_1 >>> 0) {
                               break block58
                              }
                              $55($3_1 + 8 | 0, 0, $4_1, HEAP32[$1_1 + ($4_1 << 2) >> 2], HEAPF32[$0_1 + 12 >> 2]);
                              $8_1 = $8_1 + 8 | 0;
                              if (($8_1 | 0) != 56) {
                               continue
                              }
                              break;
                             };
                             HEAP32[$3_1 + 740 >> 2] = 362;
                             HEAP32[$3_1 + 744 >> 2] = 1065353216;
                             HEAP32[$3_1 + 732 >> 2] = 338;
                             HEAP32[$3_1 + 736 >> 2] = -1082130432;
                             HEAP32[$3_1 + 724 >> 2] = 290;
                             HEAP32[$3_1 + 728 >> 2] = 1065353216;
                             HEAP32[$3_1 + 716 >> 2] = 230;
                             HEAP32[$3_1 + 720 >> 2] = -1082130432;
                             HEAP32[$3_1 + 708 >> 2] = 150;
                             HEAP32[$3_1 + 712 >> 2] = 1065353216;
                             $8_1 = 0;
                             while (1) {
                              $0_1 = ($3_1 + 700 | 0) + $8_1 | 0;
                              $4_1 = HEAP32[$0_1 + 8 >> 2];
                              if ($4_1 >>> 0 >= $11_1 >>> 0) {
                               break block59
                              }
                              $55($3_1 + 8 | 0, 8, $4_1, HEAP32[$1_1 + ($4_1 << 2) >> 2], HEAPF32[$0_1 + 12 >> 2]);
                              $8_1 = $8_1 + 8 | 0;
                              if (($8_1 | 0) != 40) {
                               continue
                              }
                              break;
                             };
                             HEAP32[$3_1 + 748 >> 2] = 160;
                             HEAP32[$3_1 + 752 >> 2] = 74;
                             HEAP32[$3_1 + 740 >> 2] = 140;
                             HEAP32[$3_1 + 744 >> 2] = 74;
                             HEAP32[$3_1 + 732 >> 2] = 342;
                             HEAP32[$3_1 + 736 >> 2] = 56;
                             HEAP32[$3_1 + 724 >> 2] = 245;
                             HEAP32[$3_1 + 728 >> 2] = 56;
                             HEAP32[$3_1 + 716 >> 2] = 196;
                             HEAP32[$3_1 + 720 >> 2] = 54;
                             HEAP32[$3_1 + 708 >> 2] = 30;
                             HEAP32[$3_1 + 712 >> 2] = 54;
                             $1_1 = 0;
                             while (1) {
                              $5_1 = $3_1 + 8 | 0;
                              $4_1 = ($3_1 + 700 | 0) + $1_1 | 0;
                              $0_1 = HEAP32[$4_1 + 8 >> 2];
                              $55($5_1, 0, $0_1, $52($5_1, $0_1, HEAP32[$4_1 + 12 >> 2]), Math_fround(-1.0));
                              $1_1 = $1_1 + 8 | 0;
                              if (($1_1 | 0) != 48) {
                               continue
                              }
                              break;
                             };
                             $55($5_1, 8, 92, $52($5_1, 92, 53), Math_fround(1.0));
                             $55($5_1, 8, 210, $52($5_1, 210, 97), Math_fround(-1.0));
                             HEAP32[$3_1 + 772 >> 2] = 206;
                             HEAP32[$3_1 + 776 >> 2] = 96;
                             HEAP32[$3_1 + 764 >> 2] = 230;
                             HEAP32[$3_1 + 768 >> 2] = 72;
                             HEAP32[$3_1 + 756 >> 2] = 150;
                             HEAP32[$3_1 + 760 >> 2] = 70;
                             HEAP32[$3_1 + 748 >> 2] = 130;
                             HEAP32[$3_1 + 752 >> 2] = 70;
                             HEAP32[$3_1 + 740 >> 2] = 286;
                             HEAP32[$3_1 + 744 >> 2] = 53;
                             HEAP32[$3_1 + 732 >> 2] = 200;
                             HEAP32[$3_1 + 736 >> 2] = 53;
                             HEAP32[$3_1 + 724 >> 2] = 152;
                             HEAP32[$3_1 + 728 >> 2] = 55;
                             HEAP32[$3_1 + 716 >> 2] = 108;
                             HEAP32[$3_1 + 720 >> 2] = 52;
                             HEAP32[$3_1 + 708 >> 2] = 66;
                             HEAP32[$3_1 + 712 >> 2] = 56;
                             $1_1 = 0;
                             while (1) {
                              $6_1 = $3_1 + 8 | 0;
                              $0_1 = ($3_1 + 700 | 0) + $1_1 | 0;
                              $5_1 = HEAP32[$0_1 + 8 >> 2];
                              $0_1 = HEAP32[$0_1 + 12 >> 2];
                              if (($0_1 | 0) <= 0) {
                               $0_1 = 2
                              } else {
                               block60 : {
                                while (1) {
                                 $4_1 = $51($6_1, $5_1, $0_1) & 255;
                                 if ($4_1 >>> 0 > 27) {
                                  break block60
                                 }
                                 if (!(1 << $4_1 & 138759041)) {
                                  break block60
                                 }
                                 $4_1 = ($0_1 | 0) > 1;
                                 $0_1 = $0_1 - 1 | 0;
                                 if ($4_1) {
                                  continue
                                 }
                                 break;
                                };
                                $0_1 = 0;
                               }
                               $14_1 = Math_fround(Math_ceil(Math_fround(Math_fround(Math_fround(Math_fround($0_1 + 1 | 0) * Math_fround(32.0)) + Math_fround(18.0)) * Math_fround(.03125))));
                               if (Math_fround(Math_abs($14_1)) < Math_fround(2147483648.0)) {
                                $0_1 = ~~$14_1
                               } else {
                                $0_1 = -2147483648
                               }
                              }
                              $55($6_1, 7, $5_1, $0_1, Math_fround(1.0));
                              $1_1 = $1_1 + 8 | 0;
                              if (($1_1 | 0) != 72) {
                               continue
                              }
                              break;
                             };
                             HEAP32[$3_1 + 756 >> 2] = 60;
                             HEAP32[$3_1 + 760 >> 2] = 12;
                             HEAP32[$3_1 + 748 >> 2] = 350;
                             HEAP32[$3_1 + 752 >> 2] = 16;
                             HEAP32[$3_1 + 740 >> 2] = 300;
                             HEAP32[$3_1 + 744 >> 2] = 18;
                             HEAP32[$3_1 + 732 >> 2] = 230;
                             HEAP32[$3_1 + 736 >> 2] = 22;
                             HEAP32[$3_1 + 724 >> 2] = 150;
                             HEAP32[$3_1 + 728 >> 2] = 20;
                             HEAP32[$3_1 + 716 >> 2] = 80;
                             HEAP32[$3_1 + 720 >> 2] = 22;
                             HEAP32[$3_1 + 708 >> 2] = 40;
                             HEAP32[$3_1 + 712 >> 2] = 26;
                             $1_1 = 0;
                             while (1) {
                              $4_1 = $3_1 + 8 | 0;
                              $0_1 = ($3_1 + 700 | 0) + $1_1 | 0;
                              $55($4_1, 1, HEAP32[$0_1 + 8 >> 2], HEAP32[$0_1 + 12 >> 2], Math_fround(1.0));
                              $1_1 = $1_1 + 8 | 0;
                              if (($1_1 | 0) != 56) {
                               continue
                              }
                              break;
                             };
                             $0_1 = HEAP32[$3_1 + 208 >> 2];
                             if (!$0_1) {
                              break block61
                             }
                             $16_1 = HEAPF32[$3_1 + 416 >> 2];
                             $26_1 = HEAPF32[$3_1 + 412 >> 2];
                             $1_1 = HEAP32[$3_1 + 204 >> 2];
                             $24_1 = HEAPF32[$1_1 + 12 >> 2];
                             $14_1 = HEAPF32[$1_1 + 16 >> 2];
                             $159($15_1, $4_1, 196);
                             HEAP32[$15_1 + 200 >> 2] = $0_1;
                             HEAP32[$15_1 + 196 >> 2] = $1_1;
                             $159($15_1 + 204 | 0, $3_1 + 212 | 0, 192);
                             HEAPF32[$15_1 + 408 >> 2] = $16_1;
                             HEAPF32[$15_1 + 404 >> 2] = $26_1;
                             $16_1 = Math_fround($14_1 - $16_1);
                             HEAPF32[$15_1 + 400 >> 2] = $16_1;
                             $14_1 = Math_fround(Math_fround($24_1 + Math_fround($26_1 * Math_fround(-.5))) + Math_fround(26.0));
                             HEAPF32[$15_1 + 396 >> 2] = $14_1;
                             $159($15_1 + 412 | 0, $3_1 + 420 | 0, 84);
                             HEAPF32[$15_1 + 500 >> 2] = $16_1;
                             HEAPF32[$15_1 + 496 >> 2] = $14_1;
                             $159($15_1 + 504 | 0, $3_1 + 512 | 0, 60);
                             HEAP32[$15_1 + 564 >> 2] = 0;
                             $159($15_1 + 568 | 0, $3_1 + 576 | 0, 104);
                             $10($3_1 + 688 | 0, 4, 4);
                             global$0 = $3_1 + 880 | 0;
                             break block62;
                            }
                            $120(4, 8);
                            wasm2js_trap();
                           }
                           $135(0, 0, 1057648);
                           wasm2js_trap();
                          }
                          $135($0_1, $9_1, 1057664);
                          wasm2js_trap();
                         }
                         $135($0_1, $12_1, 1057680);
                         wasm2js_trap();
                        }
                        $135($0_1, $12_1, 1057696);
                        wasm2js_trap();
                       }
                       $135($8_1, $5_1, 1057488);
                       wasm2js_trap();
                      }
                      $135(292, $11_1, 1056360);
                      wasm2js_trap();
                     }
                     $135($10_1, $11_1, 1057472);
                     wasm2js_trap();
                    }
                    $135(300, $11_1, 1050872);
                    wasm2js_trap();
                   }
                   $135($4_1, $11_1, 1057456);
                   wasm2js_trap();
                  }
                  $135($4_1, $11_1, 1057440);
                  wasm2js_trap();
                 }
                 $135($6_1, $11_1, 1057424);
                 wasm2js_trap();
                }
                $135($4_1, $11_1, 1057408);
                wasm2js_trap();
               }
               $135($4_1, $11_1, 1057392);
               wasm2js_trap();
              }
              break block12;
             }
             $135($6_1, $12_1, 1057504);
             wasm2js_trap();
            }
            $135(321, $12_1, 1056176);
            wasm2js_trap();
           }
           $135(132, $12_1, 1056144);
           wasm2js_trap();
          }
          $135(129, $12_1, 1056128);
          wasm2js_trap();
         }
         $135($4_1, $12_1, 1057536);
         wasm2js_trap();
        }
        $135($10_1, $12_1, 1057552);
        wasm2js_trap();
       }
       $135($1_1, $0_1, 1057568);
       wasm2js_trap();
      }
      $117(1, 83);
      wasm2js_trap();
     }
    }
    HEAP32[$2_1 + 528 >> 2] = $23_1;
    $4_1 = $2_1 + 8 | 0;
    $37($2_1, $4_1);
    $1_1 = HEAP32[$2_1 + 4 >> 2];
    HEAP32[$2_1 + 92 >> 2] = $1_1;
    $0_1 = HEAP32[$2_1 >> 2];
    HEAP32[$2_1 + 88 >> 2] = $0_1;
    HEAP32[$2_1 + 84 >> 2] = $1_1;
    HEAP32[$2_1 + 80 >> 2] = $0_1;
    $159($13_1, $4_1, 672);
    global$0 = $2_1 + 1360 | 0;
    break block63;
   }
   $135(0, 0, 1053892);
   wasm2js_trap();
  }
  if (HEAPU8[1064096] != 3) {
   $3()
  }
  $50($25_1 + 8 | 0, 1064056);
  $27_1 = HEAP32[$25_1 + 12 >> 2];
  $21_1 = $27_1 + 8 | 0;
  $2_1 = global$0 - 688 | 0;
  global$0 = $2_1;
  HEAP32[$2_1 + 8 >> 2] = $30_1;
  $3_1 = $21_1 + 16 | 0;
  $10_1 = $4($3_1, $2_1 + 8 | 0);
  $6_1 = i64toi32_i32$HIGH_BITS;
  if (!HEAP32[$21_1 + 8 >> 2]) {
   $7_1 = 0;
   $20_1 = global$0 + -64 | 0;
   global$0 = $20_1;
   $23_1 = HEAP32[$21_1 + 12 >> 2];
   $1_1 = $23_1 + 1 | 0;
   block68 : {
    if ($1_1 >>> 0 >= $23_1 >>> 0) {
     $18_1 = HEAP32[$21_1 + 4 >> 2];
     $8_1 = $18_1 + 1 | 0;
     $0_1 = $8_1 >>> 3 | 0;
     block64 : {
      $15_1 = $18_1 >>> 0 < 8 ? $18_1 : Math_imul($0_1, 7);
      block69 : {
       if ($1_1 >>> 0 > $15_1 >>> 1 >>> 0) {
        $0_1 = $15_1 + 1 | 0;
        $0_1 = $0_1 >>> 0 > $1_1 >>> 0 ? $0_1 : $1_1;
        block65 : {
         if ($0_1 >>> 0 >= 15) {
          if ($0_1 >>> 0 > 536870911) {
           break block64
          }
          $0_1 = (-1 >>> Math_clz32((($0_1 << 3 >>> 0) / 7 | 0) - 1 | 0) | 0) + 1 | 0;
          break block65;
         }
         $0_1 = $0_1 >>> 0 < 4 ? 4 : ($0_1 & 8) + 8 | 0;
        }
        $13_1 = $20_1 + 48 | 0;
        $11_1 = global$0 - 16 | 0;
        global$0 = $11_1;
        $1_1 = $0_1;
        $0_1 = __wasm_i64_mul($0_1, 0, 680, 0);
        block67 : {
         block66 : {
          if (i64toi32_i32$HIGH_BITS) {
           break block66
          }
          $4_1 = $0_1 + 7 | 0;
          if ($4_1 >>> 0 < $0_1 >>> 0) {
           break block66
          }
          $0_1 = $1_1 + 8 | 0;
          $4_1 = $4_1 & -8;
          $5_1 = $0_1 + $4_1 | 0;
          if ($0_1 >>> 0 > $5_1 >>> 0) {
           break block66
          }
          if ($5_1 >>> 0 > 2147483640) {
           break block66
          }
          if ($5_1) {
           $0_1 = $92($5_1, 8)
          } else {
           $0_1 = 8
          }
          if (!$0_1) {
           $120(8, $5_1);
           wasm2js_trap();
          }
          HEAP32[$13_1 + 12 >> 2] = 0;
          $5_1 = $1_1 - 1 | 0;
          HEAP32[$13_1 + 4 >> 2] = $5_1;
          HEAP32[$13_1 >> 2] = $0_1 + $4_1;
          HEAP32[$13_1 + 8 >> 2] = $5_1 >>> 0 < 8 ? $5_1 : Math_imul($1_1 >>> 3 | 0, 7);
          break block67;
         }
         $115();
         $0_1 = HEAP32[$11_1 + 4 >> 2];
         HEAP32[$13_1 + 4 >> 2] = HEAP32[$11_1 >> 2];
         HEAP32[$13_1 + 8 >> 2] = $0_1;
         HEAP32[$13_1 >> 2] = 0;
        }
        global$0 = $11_1 + 16 | 0;
        $28_1 = HEAP32[$20_1 + 56 >> 2];
        $15_1 = HEAP32[$20_1 + 52 >> 2];
        $18_1 = HEAP32[$20_1 + 48 >> 2];
        $0_1 = $15_1;
        if (!$18_1) {
         break block68
        }
        $1_1 = HEAP32[$20_1 + 60 >> 2];
        $0_1 = $15_1 + 9 | 0;
        if ($0_1) {
         $160($18_1, 255, $0_1)
        }
        HEAP32[$20_1 + 44 >> 2] = $1_1;
        HEAP32[$20_1 + 40 >> 2] = $28_1;
        HEAP32[$20_1 + 36 >> 2] = $15_1;
        HEAP32[$20_1 + 32 >> 2] = $18_1;
        HEAP32[$20_1 + 28 >> 2] = 8;
        if ($23_1) {
         $11_1 = HEAP32[$21_1 >> 2];
         $13_1 = (HEAP32[$11_1 >> 2] ^ -1) & -2139062144;
         $19_1 = (HEAP32[$11_1 + 4 >> 2] ^ -1) & -2139062144;
         $9_1 = $23_1;
         $0_1 = $11_1;
         while (1) {
          if (!($13_1 | $19_1)) {
           while (1) {
            $7_1 = $7_1 + 8 | 0;
            $0_1 = $0_1 + 8 | 0;
            $4_1 = HEAP32[$0_1 >> 2] & -2139062144;
            $1_1 = HEAP32[$0_1 + 4 >> 2] & -2139062144;
            if (($4_1 | 0) == -2139062144 & ($1_1 | 0) == -2139062144) {
             continue
            }
            break;
           };
           $19_1 = $1_1 ^ -2139062144;
           $13_1 = $4_1 ^ -2139062144;
          }
          $12_1 = (__wasm_ctz_i64($13_1, $19_1) >>> 3 | 0) + $7_1 | 0;
          $5_1 = $4($3_1, ($11_1 + Math_imul($12_1, -680) | 0) - 680 | 0);
          $4_1 = $5_1 & $15_1;
          $1_1 = $18_1 + $4_1 | 0;
          $17_1 = (HEAPU8[$1_1 | 0] | HEAPU8[$1_1 + 1 | 0] << 8 | (HEAPU8[$1_1 + 2 | 0] << 16 | HEAPU8[$1_1 + 3 | 0] << 24)) & -2139062144;
          $1_1 = (HEAPU8[$1_1 + 4 | 0] | HEAPU8[$1_1 + 5 | 0] << 8 | (HEAPU8[$1_1 + 6 | 0] << 16 | HEAPU8[$1_1 + 7 | 0] << 24)) & -2139062144;
          $8_1 = $1_1;
          if (!($1_1 | $17_1)) {
           $22_1 = 8;
           while (1) {
            $1_1 = $4_1 + $22_1 | 0;
            $22_1 = $22_1 + 8 | 0;
            $4_1 = $1_1 & $15_1;
            $1_1 = $18_1 + $4_1 | 0;
            $17_1 = (HEAPU8[$1_1 | 0] | HEAPU8[$1_1 + 1 | 0] << 8 | (HEAPU8[$1_1 + 2 | 0] << 16 | HEAPU8[$1_1 + 3 | 0] << 24)) & -2139062144;
            $1_1 = (HEAPU8[$1_1 + 4 | 0] | HEAPU8[$1_1 + 5 | 0] << 8 | (HEAPU8[$1_1 + 6 | 0] << 16 | HEAPU8[$1_1 + 7 | 0] << 24)) & -2139062144;
            $8_1 = $1_1;
            if (!($1_1 | $17_1)) {
             continue
            }
            break;
           };
          }
          $1_1 = $13_1;
          $13_1 = $1_1 - 1 & $1_1;
          $19_1 = $19_1 & $19_1 - !$1_1;
          $4_1 = $15_1 & (__wasm_ctz_i64($17_1, $8_1) >>> 3 | 0) + $4_1;
          if (HEAP8[$18_1 + $4_1 | 0] >= 0) {
           $4_1 = __wasm_ctz_i64(HEAP32[$18_1 >> 2] & -2139062144, HEAP32[$18_1 + 4 >> 2] & -2139062144) >>> 3 | 0
          }
          $1_1 = $5_1 >>> 25 | 0;
          HEAP8[$4_1 + $18_1 | 0] = $1_1;
          HEAP8[($18_1 + ($15_1 & $4_1 - 8) | 0) + 8 | 0] = $1_1;
          $159(($18_1 + Math_imul($4_1, -680) | 0) - 680 | 0, ($11_1 + Math_imul($12_1, -680) | 0) - 680 | 0, 680);
          $9_1 = $9_1 - 1 | 0;
          if ($9_1) {
           continue
          }
          break;
         };
        }
        $4_1 = $20_1 + 32 | 0;
        HEAP32[$20_1 + 44 >> 2] = $23_1;
        HEAP32[$20_1 + 40 >> 2] = $28_1 - $23_1;
        $7_1 = 0;
        while (1) {
         $0_1 = $7_1 + $21_1 | 0;
         $1_1 = HEAP32[$0_1 >> 2];
         $5_1 = $0_1;
         $0_1 = $4_1 + $7_1 | 0;
         HEAP32[$5_1 >> 2] = HEAP32[$0_1 >> 2];
         HEAP32[$0_1 >> 2] = $1_1;
         $7_1 = $7_1 + 4 | 0;
         if (($7_1 | 0) != 16) {
          continue
         }
         break;
        };
        $0_1 = HEAP32[$20_1 + 36 >> 2];
        if (!$0_1) {
         break block69
        }
        $1_1 = Math_imul($0_1, 680) + 687 & -8;
        $0_1 = ($1_1 + $0_1 | 0) + 9 | 0;
        if (!$0_1) {
         break block69
        }
        $95(HEAP32[$20_1 + 32 >> 2] - $1_1 | 0, $0_1);
        break block69;
       }
       if ($8_1) {
        $4_1 = $0_1 + (($8_1 & 7) != 0) | 0;
        $9_1 = HEAP32[$21_1 >> 2];
        $7_1 = $9_1;
        while (1) {
         $5_1 = $7_1;
         $1_1 = HEAP32[$5_1 >> 2];
         $0_1 = HEAP32[$5_1 + 4 >> 2];
         $13_1 = $0_1;
         $7_1 = $0_1 ^ -1;
         $0_1 = $7_1 >>> 7 | 0;
         $11_1 = $1_1 | 2139062143;
         $7_1 = $11_1 + ((($7_1 & 127) << 25 | ($1_1 ^ -1) >>> 7) & 16843009) | 0;
         $1_1 = ($0_1 & 16843009) + ($13_1 | 2139062143) | 0;
         HEAP32[$5_1 >> 2] = $7_1;
         HEAP32[$5_1 + 4 >> 2] = $7_1 >>> 0 < $11_1 >>> 0 ? $1_1 + 1 | 0 : $1_1;
         $7_1 = $5_1 + 8 | 0;
         $4_1 = $4_1 - 1 | 0;
         if ($4_1) {
          continue
         }
         break;
        };
        block70 : {
         if ($8_1 >>> 0 >= 8) {
          $0_1 = HEAPU8[$9_1 + 4 | 0] | HEAPU8[$9_1 + 5 | 0] << 8 | (HEAPU8[$9_1 + 6 | 0] << 16 | HEAPU8[$9_1 + 7 | 0] << 24);
          $4_1 = $8_1 + $9_1 | 0;
          $1_1 = HEAPU8[$9_1 | 0] | HEAPU8[$9_1 + 1 | 0] << 8 | (HEAPU8[$9_1 + 2 | 0] << 16 | HEAPU8[$9_1 + 3 | 0] << 24);
          HEAP8[$4_1 | 0] = $1_1;
          HEAP8[$4_1 + 1 | 0] = $1_1 >>> 8;
          HEAP8[$4_1 + 2 | 0] = $1_1 >>> 16;
          HEAP8[$4_1 + 3 | 0] = $1_1 >>> 24;
          HEAP8[$4_1 + 4 | 0] = $0_1;
          HEAP8[$4_1 + 5 | 0] = $0_1 >>> 8;
          HEAP8[$4_1 + 6 | 0] = $0_1 >>> 16;
          HEAP8[$4_1 + 7 | 0] = $0_1 >>> 24;
          break block70;
         }
         if (!$8_1) {
          break block70
         }
         $159($9_1 + 8 | 0, $9_1, $8_1);
        }
        $0_1 = $9_1;
        $4_1 = 0;
        while (1) {
         $11_1 = $4_1;
         $4_1 = $4_1 + 1 | 0;
         $17_1 = $9_1 + $11_1 | 0;
         block71 : {
          if (HEAPU8[$17_1 | 0] != 128) {
           break block71
          }
          $8_1 = $9_1 + Math_imul($4_1, -680) | 0;
          $28_1 = ($9_1 + Math_imul($11_1, -680) | 0) - 680 | 0;
          block72 : {
           while (1) {
            $5_1 = $4($3_1, $28_1);
            $12_1 = $5_1 & $18_1;
            $7_1 = $12_1;
            $1_1 = $9_1 + $7_1 | 0;
            $13_1 = HEAPU8[$1_1 | 0] | HEAPU8[$1_1 + 1 | 0] << 8 | (HEAPU8[$1_1 + 2 | 0] << 16 | HEAPU8[$1_1 + 3 | 0] << 24);
            $1_1 = (HEAPU8[$1_1 + 4 | 0] | HEAPU8[$1_1 + 5 | 0] << 8 | (HEAPU8[$1_1 + 6 | 0] << 16 | HEAPU8[$1_1 + 7 | 0] << 24)) & -2139062144;
            $19_1 = $1_1;
            $13_1 = $13_1 & -2139062144;
            if (!($1_1 | $13_1)) {
             $22_1 = 8;
             while (1) {
              $1_1 = $7_1 + $22_1 | 0;
              $22_1 = $22_1 + 8 | 0;
              $7_1 = $1_1 & $18_1;
              $1_1 = $9_1 + $7_1 | 0;
              $13_1 = HEAPU8[$1_1 | 0] | HEAPU8[$1_1 + 1 | 0] << 8 | (HEAPU8[$1_1 + 2 | 0] << 16 | HEAPU8[$1_1 + 3 | 0] << 24);
              $1_1 = (HEAPU8[$1_1 + 4 | 0] | HEAPU8[$1_1 + 5 | 0] << 8 | (HEAPU8[$1_1 + 6 | 0] << 16 | HEAPU8[$1_1 + 7 | 0] << 24)) & -2139062144;
              $19_1 = $1_1;
              $13_1 = $13_1 & -2139062144;
              if (!($1_1 | $13_1)) {
               continue
              }
              break;
             };
            }
            $7_1 = $18_1 & (__wasm_ctz_i64($13_1, $19_1) >>> 3 | 0) + $7_1;
            if (HEAP8[$9_1 + $7_1 | 0] >= 0) {
             $7_1 = __wasm_ctz_i64(HEAP32[$9_1 >> 2] & -2139062144, HEAP32[$9_1 + 4 >> 2] & -2139062144) >>> 3 | 0
            }
            if (($18_1 & ($7_1 - $12_1 ^ $11_1 - $12_1)) >>> 0 >= 8) {
             $1_1 = $7_1 + $9_1 | 0;
             $13_1 = HEAPU8[$1_1 | 0];
             $19_1 = $1_1;
             $1_1 = $5_1 >>> 25 | 0;
             HEAP8[$19_1 | 0] = $1_1;
             HEAP8[($9_1 + ($18_1 & $7_1 - 8) | 0) + 8 | 0] = $1_1;
             $1_1 = $9_1 + Math_imul($7_1, -680) | 0;
             if (($13_1 | 0) == 255) {
              break block72
             }
             $22_1 = -680;
             while (1) {
              $12_1 = $0_1 + $22_1 | 0;
              $13_1 = HEAPU8[$12_1 | 0] | HEAPU8[$12_1 + 1 | 0] << 8 | (HEAPU8[$12_1 + 2 | 0] << 16 | HEAPU8[$12_1 + 3 | 0] << 24);
              $7_1 = $1_1 + $22_1 | 0;
              $5_1 = HEAPU8[$7_1 | 0] | HEAPU8[$7_1 + 1 | 0] << 8 | (HEAPU8[$7_1 + 2 | 0] << 16 | HEAPU8[$7_1 + 3 | 0] << 24);
              HEAP8[$12_1 | 0] = $5_1;
              HEAP8[$12_1 + 1 | 0] = $5_1 >>> 8;
              HEAP8[$12_1 + 2 | 0] = $5_1 >>> 16;
              HEAP8[$12_1 + 3 | 0] = $5_1 >>> 24;
              HEAP8[$7_1 | 0] = $13_1;
              HEAP8[$7_1 + 1 | 0] = $13_1 >>> 8;
              HEAP8[$7_1 + 2 | 0] = $13_1 >>> 16;
              HEAP8[$7_1 + 3 | 0] = $13_1 >>> 24;
              $22_1 = $22_1 + 4 | 0;
              if ($22_1) {
               continue
              }
              break;
             };
             continue;
            }
            break;
           };
           $1_1 = $5_1 >>> 25 | 0;
           HEAP8[$17_1 | 0] = $1_1;
           HEAP8[($9_1 + ($18_1 & $11_1 - 8) | 0) + 8 | 0] = $1_1;
           break block71;
          }
          HEAP8[$17_1 | 0] = 255;
          HEAP8[($9_1 + ($18_1 & $11_1 - 8) | 0) + 8 | 0] = 255;
          $159($1_1 - 680 | 0, $8_1, 680);
         }
         $0_1 = $0_1 - 680 | 0;
         if (($11_1 | 0) != ($18_1 | 0)) {
          continue
         }
         break;
        };
       }
       HEAP32[$21_1 + 8 >> 2] = $15_1 - $23_1;
      }
      $0_1 = -1;
      break block68;
     }
     $115();
     $28_1 = HEAP32[$20_1 + 12 >> 2];
     $0_1 = HEAP32[$20_1 + 8 >> 2];
     break block68;
    }
    $115();
    $28_1 = HEAP32[$20_1 + 4 >> 2];
    $0_1 = HEAP32[$20_1 >> 2];
   }
   HEAP32[$2_1 + 4 >> 2] = $28_1;
   HEAP32[$2_1 >> 2] = $0_1;
   global$0 = $20_1 - -64 | 0;
  }
  $8_1 = $25_1 + 688 | 0;
  $9_1 = $25_1 + 16 | 0;
  $12_1 = HEAP32[$21_1 + 4 >> 2];
  $0_1 = $12_1 & $10_1;
  $7_1 = ($6_1 & 33554431) << 7 | $10_1 >>> 25;
  $5_1 = __wasm_i64_mul($7_1 & 127, 0, 16843009, 16843009);
  $23_1 = i64toi32_i32$HIGH_BITS;
  $17_1 = HEAP32[$21_1 >> 2];
  block76 : {
   block73 : {
    while (1) {
     $1_1 = $0_1 + $17_1 | 0;
     $6_1 = HEAPU8[$1_1 | 0] | HEAPU8[$1_1 + 1 | 0] << 8 | (HEAPU8[$1_1 + 2 | 0] << 16 | HEAPU8[$1_1 + 3 | 0] << 24);
     $13_1 = $5_1 ^ $6_1;
     $11_1 = $13_1 ^ -1;
     $1_1 = HEAPU8[$1_1 + 4 | 0] | HEAPU8[$1_1 + 5 | 0] << 8 | (HEAPU8[$1_1 + 6 | 0] << 16 | HEAPU8[$1_1 + 7 | 0] << 24);
     $4_1 = $23_1 ^ $1_1;
     $4_1 = ($4_1 ^ -1) & $4_1 - (($13_1 >>> 0 < 16843009) + 16843009 | 0) & -2139062144;
     $19_1 = $4_1;
     $13_1 = $13_1 - 16843009 & $11_1 & -2139062144;
     if ($4_1 | $13_1) {
      while (1) {
       $4_1 = $17_1 + Math_imul($12_1 & (__wasm_ctz_i64($13_1, $19_1) >>> 3 | 0) + $0_1, -680) | 0;
       if (HEAP32[$4_1 - 680 >> 2] == ($30_1 | 0)) {
        break block73
       }
       $4_1 = $19_1 & $19_1 - !$13_1;
       $19_1 = $4_1;
       $13_1 = $13_1 & $13_1 - 1;
       if ($4_1 | $13_1) {
        continue
       }
       break;
      }
     }
     $10_1 = $6_1 & -2139062144;
     $4_1 = $1_1 & -2139062144;
     block75 : {
      block74 : {
       if (!$32_1) {
        $19_1 = 0;
        if (!($4_1 | $10_1)) {
         break block74
        }
        $29_1 = $12_1 & (__wasm_ctz_i64($10_1, $4_1) >>> 3 | 0) + $0_1;
       }
       if ($6_1 << 1 & $10_1 | ($1_1 << 1 | $6_1 >>> 31) & $4_1) {
        break block75
       }
       $19_1 = 1;
      }
      $32_1 = $19_1;
      $31_1 = $31_1 + 8 | 0;
      $0_1 = $12_1 & $31_1 + $0_1;
      continue;
     }
     break;
    };
    $0_1 = HEAP8[$17_1 + $29_1 | 0];
    if (($0_1 | 0) >= 0) {
     $29_1 = __wasm_ctz_i64(HEAP32[$17_1 >> 2] & -2139062144, HEAP32[$17_1 + 4 >> 2] & -2139062144) >>> 3 | 0;
     $0_1 = HEAPU8[$17_1 + $29_1 | 0];
    }
    $159($2_1 + 16 | 0, $9_1, 672);
    $1_1 = $7_1 & 127;
    HEAP8[$17_1 + $29_1 | 0] = $1_1;
    HEAP8[($17_1 + ($12_1 & $29_1 - 8) | 0) + 8 | 0] = $1_1;
    HEAP32[$21_1 + 8 >> 2] = HEAP32[$21_1 + 8 >> 2] - ($0_1 & 1);
    HEAP32[$21_1 + 12 >> 2] = HEAP32[$21_1 + 12 >> 2] + 1;
    $0_1 = $17_1 + Math_imul($29_1, -680) | 0;
    HEAP32[$0_1 - 680 >> 2] = $30_1;
    $159($0_1 - 676 | 0, $2_1 + 12 | 0, 676);
    HEAP32[$8_1 >> 2] = -1;
    break block76;
   }
   $0_1 = $4_1 - 672 | 0;
   $159($8_1, $0_1, 672);
   $159($0_1, $9_1, 672);
  }
  global$0 = $2_1 + 688 | 0;
  if (HEAP32[$25_1 + 688 >> 2] != -1) {
   $6($8_1)
  }
  HEAP8[$27_1 | 0] = 0;
  global$0 = $25_1 + 1360 | 0;
  return $30_1 | 0;
 }
 
 function $79($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0;
  $4_1 = global$0 - 32 | 0;
  global$0 = $4_1;
  HEAP32[$4_1 + 16 >> 2] = $0_1;
  if (HEAPU8[1064096] != 3) {
   $3()
  }
  $50($4_1 + 8 | 0, 1064056);
  $5_1 = HEAP32[$4_1 + 12 >> 2];
  $3_1 = $5($5_1 + 8 | 0, $4_1 + 16 | 0);
  block : {
   if (!$3_1) {
    break block
   }
   block5 : {
    block4 : {
     switch ($1_1 - 1 | 0) {
     case 0:
      $0_1 = HEAP32[$3_1 + 200 >> 2];
      if (!$0_1) {
       break block5
      }
      $1_1 = Math_imul($0_1, 24);
      $0_1 = HEAP32[$3_1 + 196 >> 2] + 20 | 0;
      while (1) {
       $6_1 = 1;
       HEAP8[$0_1 | 0] = 1;
       $0_1 = $0_1 + 24 | 0;
       $1_1 = $1_1 - 24 | 0;
       if ($1_1) {
        continue
       }
       break;
      };
      break block;
     case 1:
      HEAP32[$3_1 + 576 >> 2] = $2_1;
      break block5;
     case 2:
      $0_1 = HEAP32[$3_1 + 188 >> 2];
      if ($0_1) {
       $1_1 = Math_imul($0_1, 24);
       $0_1 = HEAP32[$3_1 + 184 >> 2] + 20 | 0;
       while (1) {
        HEAP8[$0_1 | 0] = 1;
        $0_1 = $0_1 + 24 | 0;
        $1_1 = $1_1 - 24 | 0;
        if ($1_1) {
         continue
        }
        break;
       };
      }
      $0_1 = HEAP32[$3_1 + 212 >> 2];
      if ($0_1) {
       $1_1 = $0_1 << 4;
       $0_1 = HEAP32[$3_1 + 208 >> 2] + 13 | 0;
       while (1) {
        HEAP8[$0_1 | 0] = 1;
        $0_1 = $0_1 + 16 | 0;
        $1_1 = $1_1 - 16 | 0;
        if ($1_1) {
         continue
        }
        break;
       };
      }
      HEAP32[$4_1 + 28 >> 2] = 0;
      HEAP32[$4_1 + 20 >> 2] = 0;
      HEAP32[$4_1 + 24 >> 2] = 8;
      $33($3_1, $4_1 + 20 | 0);
      if (HEAPU8[$3_1 + 71 | 0] != 2) {
       HEAPF32[$3_1 + 396 >> 2] = HEAPF32[$3_1 + 56 >> 2] + Math_fround(-160.0);
       HEAPF32[$3_1 + 400 >> 2] = Math_fround(HEAPF32[$3_1 + 60 >> 2] + HEAPF32[$3_1 + 28 >> 2]) - HEAPF32[$3_1 + 408 >> 2];
      }
      $10($4_1 + 20 | 0, 8, 40);
      break block5;
     case 3:
      break block4;
     default:
      break block;
     };
    }
    HEAP32[$3_1 + 568 >> 2] = $2_1;
   }
   $6_1 = 1;
  }
  HEAP8[$5_1 | 0] = 0;
  global$0 = $4_1 + 32 | 0;
  return $6_1 | 0;
 }
 
 function $80($0_1) {
  $0_1 = $0_1 | 0;
  var $1_1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0, $14_1 = 0, $15_1 = 0, $16_1 = 0, $17_1 = 0, $18_1 = 0, $19_1 = 0;
  $8_1 = global$0 - 688 | 0;
  global$0 = $8_1;
  HEAP32[$8_1 + 12 >> 2] = $0_1;
  if (HEAPU8[1064096] != 3) {
   $3()
  }
  $50($8_1, 1064056);
  $13_1 = $8_1 + 16 | 0;
  $10_1 = global$0 - 688 | 0;
  global$0 = $10_1;
  $15_1 = $10_1 + 8 | 0;
  $16_1 = HEAP32[$8_1 + 4 >> 2];
  $7_1 = $16_1 + 8 | 0;
  $2_1 = $8_1 + 12 | 0;
  $4_1 = $4($7_1 + 16 | 0, $2_1);
  $12_1 = global$0 - 16 | 0;
  global$0 = $12_1;
  $14_1 = HEAP32[$7_1 + 4 >> 2];
  $9_1 = $14_1 & $4_1;
  $4_1 = __wasm_i64_mul(((i64toi32_i32$HIGH_BITS & 33554431) << 7 | $4_1 >>> 25) & 127, 0, 16843009, 16843009);
  $18_1 = i64toi32_i32$HIGH_BITS;
  $19_1 = HEAP32[$2_1 >> 2];
  $17_1 = HEAP32[$7_1 >> 2];
  block2 : {
   block1 : {
    while (1) {
     block : {
      $0_1 = $9_1 + $17_1 | 0;
      $2_1 = HEAPU8[$0_1 | 0] | HEAPU8[$0_1 + 1 | 0] << 8 | (HEAPU8[$0_1 + 2 | 0] << 16 | HEAPU8[$0_1 + 3 | 0] << 24);
      $6_1 = $4_1 ^ $2_1;
      $3_1 = $6_1 ^ -1;
      $1_1 = $6_1 - 16843009 | 0;
      $0_1 = HEAPU8[$0_1 + 4 | 0] | HEAPU8[$0_1 + 5 | 0] << 8 | (HEAPU8[$0_1 + 6 | 0] << 16 | HEAPU8[$0_1 + 7 | 0] << 24);
      $5_1 = $18_1 ^ $0_1;
      $5_1 = ($5_1 ^ -1) & $5_1 - (($6_1 >>> 0 < 16843009) + 16843009 | 0) & -2139062144;
      $6_1 = $5_1;
      $3_1 = $1_1 & $3_1 & -2139062144;
      if ($5_1 | $3_1) {
       while (1) {
        $1_1 = $17_1 + Math_imul($14_1 & (__wasm_ctz_i64($3_1, $6_1) >>> 3 | 0) + $9_1, -680) | 0;
        $5_1 = $1_1 - 680 | 0;
        if (HEAP32[$5_1 >> 2] == ($19_1 | 0)) {
         break block
        }
        $5_1 = $6_1 & $6_1 - !$3_1;
        $6_1 = $5_1;
        $3_1 = $3_1 & $3_1 - 1;
        if ($5_1 | $3_1) {
         continue
        }
        break;
       }
      }
      if ($2_1 << 1 & $2_1 & -2139062144 | ($0_1 << 1 | $2_1 >>> 31) & $0_1 & -2139062144) {
       break block1
      }
      $11_1 = $11_1 + 8 | 0;
      $9_1 = $14_1 & $11_1 + $9_1;
      continue;
     }
     break;
    };
    HEAP32[$12_1 + 12 >> 2] = $1_1;
    $9_1 = 128;
    $3_1 = HEAP32[$7_1 >> 2];
    $1_1 = ($3_1 - HEAP32[$12_1 + 12 >> 2] | 0) / 680 | 0;
    $11_1 = $1_1 + $3_1 | 0;
    $0_1 = $11_1;
    $4_1 = HEAPU8[$0_1 | 0] | HEAPU8[$0_1 + 1 | 0] << 8 | (HEAPU8[$0_1 + 2 | 0] << 16 | HEAPU8[$0_1 + 3 | 0] << 24);
    $0_1 = HEAPU8[$0_1 + 4 | 0] | HEAPU8[$0_1 + 5 | 0] << 8 | (HEAPU8[$0_1 + 6 | 0] << 16 | HEAPU8[$0_1 + 7 | 0] << 24);
    $2_1 = $0_1 << 1 | $4_1 >>> 31;
    $2_1 = __wasm_ctz_i64($4_1 & $4_1 << 1 & -2139062144, $0_1 & $2_1 & -2139062144) >>> 3 | 0;
    $6_1 = $2_1;
    $1_1 = $3_1 + (HEAP32[$7_1 + 4 >> 2] & $1_1 - 8) | 0;
    $4_1 = HEAPU8[$1_1 | 0] | HEAPU8[$1_1 + 1 | 0] << 8 | (HEAPU8[$1_1 + 2 | 0] << 16 | HEAPU8[$1_1 + 3 | 0] << 24);
    $0_1 = HEAPU8[$1_1 + 4 | 0] | HEAPU8[$1_1 + 5 | 0] << 8 | (HEAPU8[$1_1 + 6 | 0] << 16 | HEAPU8[$1_1 + 7 | 0] << 24);
    $2_1 = $0_1 << 1 | $4_1 >>> 31;
    $0_1 = Math_clz32($0_1 & $2_1 & -2139062144);
    if ($6_1 + ((($0_1 | 0) == 32 ? Math_clz32($4_1 & $4_1 << 1 & -2139062144) + 32 | 0 : $0_1) >>> 3 | 0) >>> 0 <= 7) {
     HEAP32[$7_1 + 8 >> 2] = HEAP32[$7_1 + 8 >> 2] + 1;
     $9_1 = 255;
    }
    HEAP8[$11_1 | 0] = $9_1;
    HEAP8[$1_1 + 8 | 0] = $9_1;
    HEAP32[$7_1 + 12 >> 2] = HEAP32[$7_1 + 12 >> 2] - 1;
    $159($15_1, $5_1, 680);
    break block2;
   }
   HEAP32[$15_1 + 8 >> 2] = -1;
  }
  global$0 = $12_1 + 16 | 0;
  block3 : {
   if (HEAP32[$10_1 + 16 >> 2] != -1) {
    $159($13_1, $10_1 + 16 | 0, 672);
    break block3;
   }
   HEAP32[$13_1 >> 2] = -1;
  }
  global$0 = $10_1 + 688 | 0;
  if (HEAP32[$8_1 + 16 >> 2] != -1) {
   $6($13_1)
  }
  HEAP8[$16_1 | 0] = 0;
  global$0 = $8_1 + 688 | 0;
 }
 
 function $81() {
  var $0_1 = 0, $1_1 = 0;
  $0_1 = global$0 - 16 | 0;
  global$0 = $0_1;
  $50($0_1 + 8 | 0, 1064036);
  $1_1 = HEAP32[$0_1 + 12 >> 2];
  HEAP8[$1_1 | 0] = 0;
  global$0 = $0_1 + 16 | 0;
  return HEAP32[$1_1 + 12 >> 2];
 }
 
 function $82() {
  var $0_1 = 0, $1_1 = 0;
  $0_1 = global$0 - 16 | 0;
  global$0 = $0_1;
  $50($0_1 + 8 | 0, 1064036);
  $1_1 = HEAP32[$0_1 + 12 >> 2];
  HEAP8[$1_1 | 0] = 0;
  global$0 = $0_1 + 16 | 0;
  return HEAP32[$1_1 + 8 >> 2];
 }
 
 function $83($0_1) {
  $0_1 = $0_1 | 0;
  var $1_1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0, $14_1 = 0, $15_1 = Math_fround(0), $16_1 = Math_fround(0);
  $10_1 = global$0 - 32 | 0;
  global$0 = $10_1;
  HEAP32[$10_1 + 28 >> 2] = $0_1;
  if (HEAPU8[1064096] != 3) {
   $3()
  }
  $50($10_1 + 8 | 0, 1064056);
  block3 : {
   block2 : {
    block : {
     $11_1 = HEAP32[$10_1 + 12 >> 2];
     if (!HEAP32[$11_1 + 20 >> 2]) {
      break block
     }
     $14_1 = HEAP32[$11_1 + 12 >> 2];
     $2_1 = $4($11_1 + 24 | 0, $10_1 + 28 | 0);
     $3_1 = $14_1 & $2_1;
     $5_1 = __wasm_i64_mul(((i64toi32_i32$HIGH_BITS & 33554431) << 7 | $2_1 >>> 25) & 127, 0, 16843009, 16843009);
     $7_1 = i64toi32_i32$HIGH_BITS;
     $4_1 = HEAP32[$11_1 + 8 >> 2];
     while (1) {
      block1 : {
       $2_1 = $3_1 + $4_1 | 0;
       $8_1 = HEAPU8[$2_1 | 0] | HEAPU8[$2_1 + 1 | 0] << 8 | (HEAPU8[$2_1 + 2 | 0] << 16 | HEAPU8[$2_1 + 3 | 0] << 24);
       $1_1 = $5_1 ^ $8_1;
       $12_1 = $1_1 - 16843009 | 0;
       $2_1 = HEAPU8[$2_1 + 4 | 0] | HEAPU8[$2_1 + 5 | 0] << 8 | (HEAPU8[$2_1 + 6 | 0] << 16 | HEAPU8[$2_1 + 7 | 0] << 24);
       $6_1 = $7_1 ^ $2_1;
       $6_1 = ($6_1 ^ -1) & $6_1 - (($1_1 >>> 0 < 16843009) + 16843009 | 0) & -2139062144;
       $13_1 = $6_1;
       $1_1 = ($1_1 ^ -1) & $12_1 & -2139062144;
       if ($6_1 | $1_1) {
        while (1) {
         $6_1 = $4_1 + Math_imul($14_1 & (__wasm_ctz_i64($1_1, $13_1) >>> 3 | 0) + $3_1, -680) | 0;
         if (HEAP32[$6_1 - 680 >> 2] == ($0_1 | 0)) {
          break block1
         }
         $6_1 = $13_1 & $13_1 - !$1_1;
         $13_1 = $6_1;
         $1_1 = $1_1 & $1_1 - 1;
         if ($6_1 | $1_1) {
          continue
         }
         break;
        }
       }
       if ($8_1 << 1 & $8_1 & -2139062144 | ($2_1 << 1 | $8_1 >>> 31) & $2_1 & -2139062144) {
        break block
       }
       $9_1 = $9_1 + 8 | 0;
       $3_1 = $14_1 & $9_1 + $3_1;
       continue;
      }
      break;
     };
     $12_1 = $10_1 + 16 | 0;
     $1_1 = global$0 - 16 | 0;
     global$0 = $1_1;
     $0_1 = $1_1 + 4 | 0;
     $7_1 = $6_1 - 672 | 0;
     $9_1 = HEAP32[$7_1 + 104 >> 2];
     $39($0_1, ($9_1 << 1) + 32768 | 0);
     $2_1 = HEAP32[$1_1 + 12 >> 2];
     if (($2_1 | 0) == HEAP32[$1_1 + 4 >> 2]) {
      $2($0_1, $2_1, 1, 1, 1)
     }
     HEAP8[$2_1 + HEAP32[$1_1 + 8 >> 2] | 0] = 123;
     HEAP32[$1_1 + 12 >> 2] = $2_1 + 1;
     $2_1 = $1_1 + 4 | 0;
     $0_1 = HEAPU8[$7_1 + 669 | 0] << 2;
     $44($2_1, 1054632, 5, HEAP32[$0_1 + 1059304 >> 2], HEAP32[$0_1 + 1059292 >> 2]);
     $46($2_1, 1054637, 10, HEAP32[$7_1 + 520 >> 2], 0);
     $46($2_1, 1054647, 4, HEAP32[$7_1 + 524 >> 2], 0);
     $46($2_1, 1054651, 4, HEAP32[$7_1 + 528 >> 2], 0);
     $46($2_1, 1054655, 9, HEAP32[$7_1 + 580 >> 2], 0);
     $42($2_1, 1054664, 11, HEAPU8[$7_1 + 660 | 0]);
     $0_1 = HEAP32[$7_1 + 540 >> 2];
     $46($2_1, 1054675, 8, $0_1, $0_1 >> 31);
     $43($2_1, 1054683, 7, HEAPF32[$7_1 + 556 >> 2]);
     $43($2_1, 1054690, 7, HEAPF32[$7_1 + 560 >> 2]);
     $0_1 = HEAP32[$7_1 + 544 >> 2];
     $46($2_1, 1054697, 15, $0_1, $0_1 >> 31);
     $0_1 = HEAP32[$7_1 + 548 >> 2];
     $46($2_1, 1054712, 11, $0_1, $0_1 >> 31);
     $0_1 = HEAPU8[$7_1 + 71 | 0] == 2;
     $44($2_1, 1054723, 12, $0_1 ? 1 : HEAP32[$7_1 + 8 >> 2], $0_1 ? 0 : HEAP32[$7_1 + 12 >> 2]);
     $1($2_1, 1054735, 5);
     $0_1 = HEAP32[$1_1 + 12 >> 2];
     if (($0_1 | 0) == HEAP32[$1_1 + 4 >> 2]) {
      $2($2_1, $0_1, 1, 1, 1)
     }
     HEAP8[$0_1 + HEAP32[$1_1 + 8 >> 2] | 0] = 34;
     $3_1 = $0_1 + 1 | 0;
     HEAP32[$1_1 + 12 >> 2] = $3_1;
     if ($9_1) {
      $6_1 = HEAP32[$7_1 + 100 >> 2];
      while (1) {
       $0_1 = HEAPU8[$6_1 | 0] + 48 << 24 >> 24;
       $5_1 = ($0_1 | 0) >= 0;
       $8_1 = $5_1 ? 1 : 2;
       if ($8_1 >>> 0 > HEAP32[$1_1 + 4 >> 2] - $3_1 >>> 0) {
        $2($1_1 + 4 | 0, $3_1, $8_1, 1, 1)
       }
       $6_1 = $6_1 + 1 | 0;
       $2_1 = HEAP32[$1_1 + 8 >> 2] + $3_1 | 0;
       if (!$5_1) {
        HEAP8[$2_1 + 1 | 0] = $0_1 & 191;
        $0_1 = ($0_1 & 192) >>> 6 | -64;
       }
       HEAP8[$2_1 | 0] = $0_1;
       $3_1 = $3_1 + $8_1 | 0;
       HEAP32[$1_1 + 12 >> 2] = $3_1;
       $9_1 = $9_1 - 1 | 0;
       if ($9_1) {
        continue
       }
       break;
      };
     }
     if (HEAP32[$1_1 + 4 >> 2] - $3_1 >>> 0 <= 1) {
      $2($1_1 + 4 | 0, $3_1, 2, 1, 1);
      $3_1 = HEAP32[$1_1 + 12 >> 2];
     }
     $0_1 = HEAP32[$1_1 + 8 >> 2] + $3_1 | 0;
     HEAP8[$0_1 | 0] = 34;
     HEAP8[$0_1 + 1 | 0] = 44;
     HEAP32[$1_1 + 12 >> 2] = $3_1 + 2;
     $0_1 = $1_1 + 4 | 0;
     $1($0_1, 1051625, 5);
     $2_1 = HEAP32[$1_1 + 12 >> 2];
     if (($2_1 | 0) == HEAP32[$1_1 + 4 >> 2]) {
      $2($0_1, $2_1, 1, 1, 1)
     }
     HEAP8[$2_1 + HEAP32[$1_1 + 8 >> 2] | 0] = 34;
     $3_1 = $2_1 + 1 | 0;
     HEAP32[$1_1 + 12 >> 2] = $3_1;
     $9_1 = HEAP32[$7_1 + 116 >> 2];
     if ($9_1) {
      $6_1 = HEAP32[$7_1 + 112 >> 2];
      while (1) {
       $0_1 = HEAPU8[$6_1 | 0] + 48 << 24 >> 24;
       $5_1 = ($0_1 | 0) >= 0;
       $8_1 = $5_1 ? 1 : 2;
       if ($8_1 >>> 0 > HEAP32[$1_1 + 4 >> 2] - $3_1 >>> 0) {
        $2($1_1 + 4 | 0, $3_1, $8_1, 1, 1)
       }
       $6_1 = $6_1 + 1 | 0;
       $2_1 = HEAP32[$1_1 + 8 >> 2] + $3_1 | 0;
       if (!$5_1) {
        HEAP8[$2_1 + 1 | 0] = $0_1 & 191;
        $0_1 = ($0_1 & 192) >>> 6 | -64;
       }
       HEAP8[$2_1 | 0] = $0_1;
       $3_1 = $3_1 + $8_1 | 0;
       HEAP32[$1_1 + 12 >> 2] = $3_1;
       $9_1 = $9_1 - 1 | 0;
       if ($9_1) {
        continue
       }
       break;
      };
     }
     if (HEAP32[$1_1 + 4 >> 2] - $3_1 >>> 0 <= 1) {
      $2($1_1 + 4 | 0, $3_1, 2, 1, 1);
      $3_1 = HEAP32[$1_1 + 12 >> 2];
     }
     $0_1 = HEAP32[$1_1 + 8 >> 2] + $3_1 | 0;
     HEAP8[$0_1 | 0] = 34;
     HEAP8[$0_1 + 1 | 0] = 44;
     HEAP32[$1_1 + 12 >> 2] = $3_1 + 2;
     $0_1 = $1_1 + 4 | 0;
     $1($0_1, 1054740, 7);
     $2_1 = HEAP32[$1_1 + 12 >> 2];
     if (($2_1 | 0) == HEAP32[$1_1 + 4 >> 2]) {
      $2($0_1, $2_1, 1, 1, 1)
     }
     HEAP8[$2_1 + HEAP32[$1_1 + 8 >> 2] | 0] = 91;
     HEAP32[$1_1 + 12 >> 2] = $2_1 + 1;
     $0_1 = HEAP32[$7_1 + 152 >> 2];
     if ($0_1) {
      $6_1 = $0_1 << 1;
      $3_1 = HEAP32[$7_1 + 148 >> 2];
      while (1) {
       $0_1 = $1_1 + 4 | 0;
       $2_1 = HEAP16[$3_1 >> 1];
       $41($0_1, $2_1, $2_1 >> 31);
       $2_1 = HEAP32[$1_1 + 12 >> 2];
       if (($2_1 | 0) == HEAP32[$1_1 + 4 >> 2]) {
        $2($0_1, $2_1, 1, 1, 1)
       }
       $3_1 = $3_1 + 2 | 0;
       HEAP8[$2_1 + HEAP32[$1_1 + 8 >> 2] | 0] = 44;
       HEAP32[$1_1 + 12 >> 2] = $2_1 + 1;
       $6_1 = $6_1 - 2 | 0;
       if ($6_1) {
        continue
       }
       break;
      };
     }
     $0_1 = $1_1 + 4 | 0;
     $47($0_1, 93);
     $2_1 = HEAP32[$1_1 + 12 >> 2];
     if (($2_1 | 0) == HEAP32[$1_1 + 4 >> 2]) {
      $2($0_1, $2_1, 1, 1, 1)
     }
     HEAP8[$2_1 + HEAP32[$1_1 + 8 >> 2] | 0] = 44;
     HEAP32[$1_1 + 12 >> 2] = $2_1 + 1;
     $0_1 = $1_1 + 4 | 0;
     $1($0_1, 1054747, 7);
     $2_1 = HEAP32[$1_1 + 12 >> 2];
     if (($2_1 | 0) == HEAP32[$1_1 + 4 >> 2]) {
      $2($0_1, $2_1, 1, 1, 1)
     }
     HEAP8[$2_1 + HEAP32[$1_1 + 8 >> 2] | 0] = 91;
     $3_1 = $2_1 + 1 | 0;
     HEAP32[$1_1 + 12 >> 2] = $3_1;
     $0_1 = HEAP32[$7_1 + 200 >> 2];
     if ($0_1) {
      $5_1 = Math_imul($0_1, 24);
      $2_1 = HEAP32[$7_1 + 196 >> 2];
      $4_1 = 0;
      while (1) {
       if (HEAP32[$1_1 + 4 >> 2] == ($3_1 | 0)) {
        $2($1_1 + 4 | 0, $3_1, 1, 1, 1)
       }
       HEAP8[HEAP32[$1_1 + 8 >> 2] + $3_1 | 0] = 123;
       HEAP32[$1_1 + 12 >> 2] = $3_1 + 1;
       $6_1 = $1_1 + 4 | 0;
       $8_1 = $2_1 + $4_1 | 0;
       $46($6_1, 1054849, 2, HEAP32[$8_1 + 8 >> 2], 0);
       $43($6_1, 1054063, 1, HEAPF32[$8_1 + 12 >> 2]);
       $43($6_1, 1054064, 1, HEAPF32[$8_1 + 16 >> 2]);
       $42($6_1, 1054373, 6, HEAPU8[$8_1 + 20 | 0]);
       $44($6_1, 1054367, 4, HEAP32[$8_1 >> 2], HEAP32[$8_1 + 4 >> 2]);
       $47($6_1, 125);
       $0_1 = HEAP32[$1_1 + 12 >> 2];
       if (($0_1 | 0) == HEAP32[$1_1 + 4 >> 2]) {
        $2($6_1, $0_1, 1, 1, 1)
       }
       HEAP8[$0_1 + HEAP32[$1_1 + 8 >> 2] | 0] = 44;
       $3_1 = $0_1 + 1 | 0;
       HEAP32[$1_1 + 12 >> 2] = $3_1;
       $4_1 = $4_1 + 24 | 0;
       if (($5_1 | 0) != ($4_1 | 0)) {
        continue
       }
       break;
      };
     }
     $0_1 = $1_1 + 4 | 0;
     $47($0_1, 93);
     $2_1 = HEAP32[$1_1 + 12 >> 2];
     if (($2_1 | 0) == HEAP32[$1_1 + 4 >> 2]) {
      $2($0_1, $2_1, 1, 1, 1)
     }
     HEAP8[$2_1 + HEAP32[$1_1 + 8 >> 2] | 0] = 44;
     HEAP32[$1_1 + 12 >> 2] = $2_1 + 1;
     $0_1 = $1_1 + 4 | 0;
     $1($0_1, 1054754, 9);
     $2_1 = HEAP32[$1_1 + 12 >> 2];
     if (($2_1 | 0) == HEAP32[$1_1 + 4 >> 2]) {
      $2($0_1, $2_1, 1, 1, 1)
     }
     HEAP8[$2_1 + HEAP32[$1_1 + 8 >> 2] | 0] = 91;
     $4_1 = $2_1 + 1 | 0;
     HEAP32[$1_1 + 12 >> 2] = $4_1;
     $0_1 = HEAP32[$7_1 + 188 >> 2];
     if ($0_1) {
      $6_1 = Math_imul($0_1, 24);
      $3_1 = HEAP32[$7_1 + 184 >> 2];
      while (1) {
       if (HEAP32[$1_1 + 4 >> 2] == ($4_1 | 0)) {
        $2($1_1 + 4 | 0, $4_1, 1, 1, 1)
       }
       HEAP8[HEAP32[$1_1 + 8 >> 2] + $4_1 | 0] = 123;
       HEAP32[$1_1 + 12 >> 2] = $4_1 + 1;
       $2_1 = $1_1 + 4 | 0;
       $46($2_1, 1054849, 2, HEAP32[$3_1 + 8 >> 2], 0);
       $43($2_1, 1054063, 1, HEAPF32[$3_1 + 12 >> 2]);
       $43($2_1, 1054064, 1, HEAPF32[$3_1 + 16 >> 2]);
       $44($2_1, 1054048, 4, HEAP32[$3_1 >> 2], HEAP32[$3_1 + 4 >> 2]);
       $47($2_1, 125);
       $0_1 = HEAP32[$1_1 + 12 >> 2];
       if (($0_1 | 0) == HEAP32[$1_1 + 4 >> 2]) {
        $2($2_1, $0_1, 1, 1, 1)
       }
       $3_1 = $3_1 + 24 | 0;
       HEAP8[$0_1 + HEAP32[$1_1 + 8 >> 2] | 0] = 44;
       $4_1 = $0_1 + 1 | 0;
       HEAP32[$1_1 + 12 >> 2] = $4_1;
       $6_1 = $6_1 - 24 | 0;
       if ($6_1) {
        continue
       }
       break;
      };
     }
     $0_1 = $1_1 + 4 | 0;
     $47($0_1, 93);
     $2_1 = HEAP32[$1_1 + 12 >> 2];
     if (($2_1 | 0) == HEAP32[$1_1 + 4 >> 2]) {
      $2($0_1, $2_1, 1, 1, 1)
     }
     HEAP8[$2_1 + HEAP32[$1_1 + 8 >> 2] | 0] = 44;
     HEAP32[$1_1 + 12 >> 2] = $2_1 + 1;
     $0_1 = $1_1 + 4 | 0;
     $1($0_1, 1054763, 7);
     $2_1 = HEAP32[$1_1 + 12 >> 2];
     if (($2_1 | 0) == HEAP32[$1_1 + 4 >> 2]) {
      $2($0_1, $2_1, 1, 1, 1)
     }
     HEAP8[$2_1 + HEAP32[$1_1 + 8 >> 2] | 0] = 91;
     $4_1 = $2_1 + 1 | 0;
     HEAP32[$1_1 + 12 >> 2] = $4_1;
     $0_1 = HEAP32[$7_1 + 212 >> 2];
     if ($0_1) {
      $3_1 = HEAP32[$7_1 + 208 >> 2];
      $2_1 = $3_1 + ($0_1 << 4) | 0;
      while (1) {
       if (HEAP32[$1_1 + 4 >> 2] == ($4_1 | 0)) {
        $2($1_1 + 4 | 0, $4_1, 1, 1, 1)
       }
       HEAP8[HEAP32[$1_1 + 8 >> 2] + $4_1 | 0] = 123;
       HEAP32[$1_1 + 12 >> 2] = $4_1 + 1;
       $5_1 = $1_1 + 4 | 0;
       $46($5_1, 1054849, 2, HEAP32[$3_1 >> 2], 0);
       $43($5_1, 1054063, 1, HEAPF32[$3_1 + 4 >> 2]);
       $43($5_1, 1054064, 1, HEAPF32[$3_1 + 8 >> 2]);
       $46($5_1, 1054851, 5, HEAPU8[$3_1 + 12 | 0], 0);
       $47($5_1, 125);
       $0_1 = HEAP32[$1_1 + 12 >> 2];
       if (($0_1 | 0) == HEAP32[$1_1 + 4 >> 2]) {
        $2($5_1, $0_1, 1, 1, 1)
       }
       HEAP8[$0_1 + HEAP32[$1_1 + 8 >> 2] | 0] = 44;
       $4_1 = $0_1 + 1 | 0;
       HEAP32[$1_1 + 12 >> 2] = $4_1;
       $3_1 = $3_1 + 16 | 0;
       if (($2_1 | 0) != ($3_1 | 0)) {
        continue
       }
       break;
      };
     }
     $0_1 = $1_1 + 4 | 0;
     $47($0_1, 93);
     $2_1 = HEAP32[$1_1 + 12 >> 2];
     if (($2_1 | 0) == HEAP32[$1_1 + 4 >> 2]) {
      $2($0_1, $2_1, 1, 1, 1)
     }
     HEAP8[$2_1 + HEAP32[$1_1 + 8 >> 2] | 0] = 44;
     HEAP32[$1_1 + 12 >> 2] = $2_1 + 1;
     $0_1 = $1_1 + 4 | 0;
     $1($0_1, 1054770, 5);
     $2_1 = HEAP32[$1_1 + 12 >> 2];
     if (($2_1 | 0) == HEAP32[$1_1 + 4 >> 2]) {
      $2($0_1, $2_1, 1, 1, 1)
     }
     HEAP8[$2_1 + HEAP32[$1_1 + 8 >> 2] | 0] = 91;
     $4_1 = $2_1 + 1 | 0;
     HEAP32[$1_1 + 12 >> 2] = $4_1;
     $0_1 = HEAP32[$7_1 + 224 >> 2];
     if ($0_1) {
      $3_1 = HEAP32[$7_1 + 220 >> 2];
      $0_1 = $3_1 + Math_imul($0_1, 24) | 0;
      while (1) {
       if (HEAP32[$1_1 + 4 >> 2] == ($4_1 | 0)) {
        $2($1_1 + 4 | 0, $4_1, 1, 1, 1)
       }
       HEAP8[HEAP32[$1_1 + 8 >> 2] + $4_1 | 0] = 123;
       HEAP32[$1_1 + 12 >> 2] = $4_1 + 1;
       $5_1 = $1_1 + 4 | 0;
       $43($5_1, 1054063, 1, HEAPF32[$3_1 >> 2]);
       $43($5_1, 1054064, 1, HEAPF32[$3_1 + 4 >> 2]);
       $43($5_1, 1054371, 1, HEAPF32[$3_1 + 8 >> 2]);
       $43($5_1, 1054372, 1, HEAPF32[$3_1 + 12 >> 2]);
       $44($5_1, 1054363, 4, HEAPU8[$3_1 + 20 | 0] ? 1054835 : 1054842, 7);
       $47($5_1, 125);
       $2_1 = HEAP32[$1_1 + 12 >> 2];
       if (($2_1 | 0) == HEAP32[$1_1 + 4 >> 2]) {
        $2($5_1, $2_1, 1, 1, 1)
       }
       HEAP8[$2_1 + HEAP32[$1_1 + 8 >> 2] | 0] = 44;
       $4_1 = $2_1 + 1 | 0;
       HEAP32[$1_1 + 12 >> 2] = $4_1;
       $3_1 = $3_1 + 24 | 0;
       if (($0_1 | 0) != ($3_1 | 0)) {
        continue
       }
       break;
      };
     }
     $0_1 = $1_1 + 4 | 0;
     $47($0_1, 93);
     $2_1 = HEAP32[$1_1 + 12 >> 2];
     if (($2_1 | 0) == HEAP32[$1_1 + 4 >> 2]) {
      $2($0_1, $2_1, 1, 1, 1)
     }
     HEAP8[$2_1 + HEAP32[$1_1 + 8 >> 2] | 0] = 44;
     HEAP32[$1_1 + 12 >> 2] = $2_1 + 1;
     $0_1 = $1_1 + 4 | 0;
     $1($0_1, 1054775, 10);
     $2_1 = HEAP32[$1_1 + 12 >> 2];
     if (($2_1 | 0) == HEAP32[$1_1 + 4 >> 2]) {
      $2($0_1, $2_1, 1, 1, 1)
     }
     HEAP8[$2_1 + HEAP32[$1_1 + 8 >> 2] | 0] = 91;
     $3_1 = $2_1 + 1 | 0;
     HEAP32[$1_1 + 12 >> 2] = $3_1;
     $0_1 = HEAP32[$7_1 + 236 >> 2];
     if ($0_1) {
      $6_1 = Math_imul($0_1, 12);
      $4_1 = HEAP32[$7_1 + 232 >> 2] + 8 | 0;
      while (1) {
       if (HEAP32[$1_1 + 4 >> 2] == ($3_1 | 0)) {
        $2($1_1 + 4 | 0, $3_1, 1, 1, 1)
       }
       HEAP8[HEAP32[$1_1 + 8 >> 2] + $3_1 | 0] = 91;
       HEAP32[$1_1 + 12 >> 2] = $3_1 + 1;
       $0_1 = $1_1 + 4 | 0;
       $40($0_1, HEAPF32[$4_1 - 4 >> 2]);
       $2_1 = HEAP32[$1_1 + 12 >> 2];
       if (($2_1 | 0) == HEAP32[$1_1 + 4 >> 2]) {
        $2($0_1, $2_1, 1, 1, 1)
       }
       HEAP8[$2_1 + HEAP32[$1_1 + 8 >> 2] | 0] = 44;
       HEAP32[$1_1 + 12 >> 2] = $2_1 + 1;
       $0_1 = $1_1 + 4 | 0;
       $40($0_1, HEAPF32[$4_1 >> 2]);
       $3_1 = HEAP32[$1_1 + 12 >> 2];
       if (HEAP32[$1_1 + 4 >> 2] - $3_1 >>> 0 <= 1) {
        $2($0_1, $3_1, 2, 1, 1);
        $3_1 = HEAP32[$1_1 + 12 >> 2];
       }
       $0_1 = HEAP32[$1_1 + 8 >> 2] + $3_1 | 0;
       HEAP8[$0_1 | 0] = 93;
       HEAP8[$0_1 + 1 | 0] = 44;
       $3_1 = $3_1 + 2 | 0;
       HEAP32[$1_1 + 12 >> 2] = $3_1;
       $4_1 = $4_1 + 12 | 0;
       $6_1 = $6_1 - 12 | 0;
       if ($6_1) {
        continue
       }
       break;
      };
     }
     $0_1 = $1_1 + 4 | 0;
     $47($0_1, 93);
     $2_1 = HEAP32[$1_1 + 12 >> 2];
     if (($2_1 | 0) == HEAP32[$1_1 + 4 >> 2]) {
      $2($0_1, $2_1, 1, 1, 1)
     }
     HEAP8[$2_1 + HEAP32[$1_1 + 8 >> 2] | 0] = 44;
     HEAP32[$1_1 + 12 >> 2] = $2_1 + 1;
     $0_1 = $1_1 + 4 | 0;
     $1($0_1, 1054785, 7);
     $2_1 = HEAP32[$1_1 + 12 >> 2];
     if (($2_1 | 0) == HEAP32[$1_1 + 4 >> 2]) {
      $2($0_1, $2_1, 1, 1, 1)
     }
     HEAP8[$2_1 + HEAP32[$1_1 + 8 >> 2] | 0] = 91;
     $4_1 = $2_1 + 1 | 0;
     HEAP32[$1_1 + 12 >> 2] = $4_1;
     $0_1 = HEAP32[$7_1 + 176 >> 2];
     if ($0_1) {
      $3_1 = HEAP32[$7_1 + 172 >> 2];
      $5_1 = $3_1 + Math_imul($0_1, 28) | 0;
      while (1) {
       if (HEAP32[$1_1 + 4 >> 2] == ($4_1 | 0)) {
        $2($1_1 + 4 | 0, $4_1, 1, 1, 1)
       }
       HEAP8[HEAP32[$1_1 + 8 >> 2] + $4_1 | 0] = 91;
       HEAP32[$1_1 + 12 >> 2] = $4_1 + 1;
       $0_1 = $1_1 + 4 | 0;
       $41($0_1, HEAP32[$3_1 >> 2], 0);
       $2_1 = HEAP32[$1_1 + 12 >> 2];
       if (($2_1 | 0) == HEAP32[$1_1 + 4 >> 2]) {
        $2($0_1, $2_1, 1, 1, 1)
       }
       HEAP8[$2_1 + HEAP32[$1_1 + 8 >> 2] | 0] = 44;
       HEAP32[$1_1 + 12 >> 2] = $2_1 + 1;
       $2_1 = $1_1 + 4 | 0;
       $0_1 = HEAPU8[$3_1 + 24 | 0] << 2;
       $45($2_1, HEAP32[$0_1 + 1059364 >> 2], HEAP32[$0_1 + 1059316 >> 2]);
       $0_1 = HEAP32[$1_1 + 12 >> 2];
       if (($0_1 | 0) == HEAP32[$1_1 + 4 >> 2]) {
        $2($2_1, $0_1, 1, 1, 1)
       }
       HEAP8[$0_1 + HEAP32[$1_1 + 8 >> 2] | 0] = 44;
       HEAP32[$1_1 + 12 >> 2] = $0_1 + 1;
       $0_1 = $1_1 + 4 | 0;
       $40($0_1, HEAPF32[$3_1 + 4 >> 2]);
       $2_1 = HEAP32[$1_1 + 12 >> 2];
       if (($2_1 | 0) == HEAP32[$1_1 + 4 >> 2]) {
        $2($0_1, $2_1, 1, 1, 1)
       }
       HEAP8[$2_1 + HEAP32[$1_1 + 8 >> 2] | 0] = 44;
       HEAP32[$1_1 + 12 >> 2] = $2_1 + 1;
       $0_1 = $1_1 + 4 | 0;
       $40($0_1, HEAPF32[$3_1 + 8 >> 2]);
       $2_1 = HEAP32[$1_1 + 12 >> 2];
       if (($2_1 | 0) == HEAP32[$1_1 + 4 >> 2]) {
        $2($0_1, $2_1, 1, 1, 1)
       }
       HEAP8[$2_1 + HEAP32[$1_1 + 8 >> 2] | 0] = 44;
       HEAP32[$1_1 + 12 >> 2] = $2_1 + 1;
       $0_1 = $1_1 + 4 | 0;
       $2_1 = HEAP32[$3_1 + 20 >> 2];
       $41($0_1, $2_1, $2_1 >> 31);
       $4_1 = HEAP32[$1_1 + 12 >> 2];
       if (HEAP32[$1_1 + 4 >> 2] - $4_1 >>> 0 <= 1) {
        $2($0_1, $4_1, 2, 1, 1);
        $4_1 = HEAP32[$1_1 + 12 >> 2];
       }
       $0_1 = HEAP32[$1_1 + 8 >> 2] + $4_1 | 0;
       HEAP8[$0_1 | 0] = 93;
       HEAP8[$0_1 + 1 | 0] = 44;
       $4_1 = $4_1 + 2 | 0;
       HEAP32[$1_1 + 12 >> 2] = $4_1;
       $3_1 = $3_1 + 28 | 0;
       if (($5_1 | 0) != ($3_1 | 0)) {
        continue
       }
       break;
      };
     }
     $0_1 = $1_1 + 4 | 0;
     $47($0_1, 93);
     $2_1 = HEAP32[$1_1 + 12 >> 2];
     if (($2_1 | 0) == HEAP32[$1_1 + 4 >> 2]) {
      $2($0_1, $2_1, 1, 1, 1)
     }
     HEAP8[$2_1 + HEAP32[$1_1 + 8 >> 2] | 0] = 44;
     HEAP32[$1_1 + 12 >> 2] = $2_1 + 1;
     $0_1 = $1_1 + 4 | 0;
     $1($0_1, 1054609, 6);
     $2_1 = HEAP32[$1_1 + 12 >> 2];
     if (($2_1 | 0) == HEAP32[$1_1 + 4 >> 2]) {
      $2($0_1, $2_1, 1, 1, 1)
     }
     HEAP8[$2_1 + HEAP32[$1_1 + 8 >> 2] | 0] = 91;
     $4_1 = $2_1 + 1 | 0;
     HEAP32[$1_1 + 12 >> 2] = $4_1;
     $0_1 = HEAP32[$7_1 + 248 >> 2];
     if ($0_1) {
      $6_1 = Math_imul($0_1, 24);
      $3_1 = HEAP32[$7_1 + 244 >> 2];
      while (1) {
       if (HEAP32[$1_1 + 4 >> 2] == ($4_1 | 0)) {
        $2($1_1 + 4 | 0, $4_1, 1, 1, 1)
       }
       HEAP8[HEAP32[$1_1 + 8 >> 2] + $4_1 | 0] = 91;
       HEAP32[$1_1 + 12 >> 2] = $4_1 + 1;
       $0_1 = $1_1 + 4 | 0;
       $40($0_1, HEAPF32[$3_1 + 12 >> 2]);
       $2_1 = HEAP32[$1_1 + 12 >> 2];
       if (($2_1 | 0) == HEAP32[$1_1 + 4 >> 2]) {
        $2($0_1, $2_1, 1, 1, 1)
       }
       HEAP8[$2_1 + HEAP32[$1_1 + 8 >> 2] | 0] = 44;
       HEAP32[$1_1 + 12 >> 2] = $2_1 + 1;
       $0_1 = $1_1 + 4 | 0;
       $40($0_1, HEAPF32[$3_1 + 16 >> 2]);
       $2_1 = HEAP32[$1_1 + 12 >> 2];
       if (($2_1 | 0) == HEAP32[$1_1 + 4 >> 2]) {
        $2($0_1, $2_1, 1, 1, 1)
       }
       HEAP8[$2_1 + HEAP32[$1_1 + 8 >> 2] | 0] = 44;
       HEAP32[$1_1 + 12 >> 2] = $2_1 + 1;
       $0_1 = $1_1 + 4 | 0;
       $41($0_1, HEAPU8[$3_1 + 21 | 0], 0);
       $2_1 = HEAP32[$1_1 + 12 >> 2];
       if (($2_1 | 0) == HEAP32[$1_1 + 4 >> 2]) {
        $2($0_1, $2_1, 1, 1, 1)
       }
       HEAP8[$2_1 + HEAP32[$1_1 + 8 >> 2] | 0] = 44;
       HEAP32[$1_1 + 12 >> 2] = $2_1 + 1;
       $0_1 = $1_1 + 4 | 0;
       $41($0_1, HEAP32[$3_1 >> 2] == 1, 0);
       $3_1 = $3_1 + 24 | 0;
       $4_1 = HEAP32[$1_1 + 12 >> 2];
       if (HEAP32[$1_1 + 4 >> 2] - $4_1 >>> 0 <= 1) {
        $2($0_1, $4_1, 2, 1, 1);
        $4_1 = HEAP32[$1_1 + 12 >> 2];
       }
       $0_1 = HEAP32[$1_1 + 8 >> 2] + $4_1 | 0;
       HEAP8[$0_1 | 0] = 93;
       HEAP8[$0_1 + 1 | 0] = 44;
       $4_1 = $4_1 + 2 | 0;
       HEAP32[$1_1 + 12 >> 2] = $4_1;
       $6_1 = $6_1 - 24 | 0;
       if ($6_1) {
        continue
       }
       break;
      };
     }
     $0_1 = $1_1 + 4 | 0;
     $47($0_1, 93);
     $2_1 = HEAP32[$1_1 + 12 >> 2];
     if (($2_1 | 0) == HEAP32[$1_1 + 4 >> 2]) {
      $2($0_1, $2_1, 1, 1, 1)
     }
     HEAP8[$2_1 + HEAP32[$1_1 + 8 >> 2] | 0] = 44;
     HEAP32[$1_1 + 12 >> 2] = $2_1 + 1;
     $0_1 = $1_1 + 4 | 0;
     $1($0_1, 1054792, 4);
     $2_1 = HEAP32[$1_1 + 12 >> 2];
     if (($2_1 | 0) == HEAP32[$1_1 + 4 >> 2]) {
      $2($0_1, $2_1, 1, 1, 1)
     }
     HEAP8[$2_1 + HEAP32[$1_1 + 8 >> 2] | 0] = 91;
     $3_1 = $2_1 + 1 | 0;
     HEAP32[$1_1 + 12 >> 2] = $3_1;
     $0_1 = HEAP32[$7_1 + 260 >> 2];
     if ($0_1) {
      $9_1 = HEAP32[$7_1 + 256 >> 2];
      $5_1 = $9_1 + Math_imul($0_1, 52) | 0;
      while (1) {
       if (HEAP32[$1_1 + 4 >> 2] == ($3_1 | 0)) {
        $2($1_1 + 4 | 0, $3_1, 1, 1, 1)
       }
       HEAP8[HEAP32[$1_1 + 8 >> 2] + $3_1 | 0] = 123;
       HEAP32[$1_1 + 12 >> 2] = $3_1 + 1;
       $2_1 = $1_1 + 4 | 0;
       $0_1 = HEAPU8[$9_1 + 48 | 0] << 2;
       $44($2_1, 1054363, 4, HEAP32[$0_1 + 1059436 >> 2], HEAP32[$0_1 + 1059412 >> 2]);
       $44($2_1, 1054367, 4, HEAP32[$9_1 + 24 >> 2], HEAP32[$9_1 + 28 >> 2]);
       $43($2_1, 1054063, 1, HEAPF32[$9_1 + 36 >> 2]);
       $43($2_1, 1054064, 1, HEAPF32[$9_1 + 40 >> 2]);
       $1($2_1, 1054816, 5);
       $0_1 = HEAP32[$1_1 + 12 >> 2];
       if (($0_1 | 0) == HEAP32[$1_1 + 4 >> 2]) {
        $2($2_1, $0_1, 1, 1, 1)
       }
       HEAP8[$0_1 + HEAP32[$1_1 + 8 >> 2] | 0] = 91;
       HEAP32[$1_1 + 12 >> 2] = $0_1 + 1;
       $0_1 = HEAP32[$9_1 + 8 >> 2];
       if ($0_1) {
        $3_1 = HEAP32[$9_1 + 4 >> 2];
        $2_1 = $3_1 + ($0_1 << 3) | 0;
        while (1) {
         $0_1 = $1_1 + 4 | 0;
         $45($0_1, HEAP32[$3_1 >> 2], HEAP32[$3_1 + 4 >> 2]);
         $8_1 = HEAP32[$1_1 + 12 >> 2];
         if (($8_1 | 0) == HEAP32[$1_1 + 4 >> 2]) {
          $2($0_1, $8_1, 1, 1, 1)
         }
         HEAP8[$8_1 + HEAP32[$1_1 + 8 >> 2] | 0] = 44;
         HEAP32[$1_1 + 12 >> 2] = $8_1 + 1;
         $3_1 = $3_1 + 8 | 0;
         if (($2_1 | 0) != ($3_1 | 0)) {
          continue
         }
         break;
        };
       }
       $0_1 = $1_1 + 4 | 0;
       $47($0_1, 93);
       $2_1 = HEAP32[$1_1 + 12 >> 2];
       if (($2_1 | 0) == HEAP32[$1_1 + 4 >> 2]) {
        $2($0_1, $2_1, 1, 1, 1)
       }
       HEAP8[$2_1 + HEAP32[$1_1 + 8 >> 2] | 0] = 44;
       HEAP32[$1_1 + 12 >> 2] = $2_1 + 1;
       $0_1 = $1_1 + 4 | 0;
       $1($0_1, 1054821, 4);
       $2_1 = HEAP32[$1_1 + 12 >> 2];
       if (($2_1 | 0) == HEAP32[$1_1 + 4 >> 2]) {
        $2($0_1, $2_1, 1, 1, 1)
       }
       HEAP8[$2_1 + HEAP32[$1_1 + 8 >> 2] | 0] = 91;
       $3_1 = $2_1 + 1 | 0;
       HEAP32[$1_1 + 12 >> 2] = $3_1;
       $0_1 = HEAP32[$9_1 + 20 >> 2];
       if ($0_1) {
        $6_1 = $0_1 << 3;
        $4_1 = HEAP32[$9_1 + 16 >> 2];
        while (1) {
         if (HEAP32[$1_1 + 4 >> 2] == ($3_1 | 0)) {
          $2($1_1 + 4 | 0, $3_1, 1, 1, 1)
         }
         HEAP8[HEAP32[$1_1 + 8 >> 2] + $3_1 | 0] = 123;
         HEAP32[$1_1 + 12 >> 2] = $3_1 + 1;
         $8_1 = $1_1 + 4 | 0;
         $2_1 = $4_1 + 4 | 0;
         $0_1 = HEAPU8[$2_1 | 0] << 2;
         $44($8_1, 1054363, 4, HEAP32[$0_1 + 1059648 >> 2], HEAP32[$0_1 + 1059620 >> 2]);
         $0_1 = HEAPU8[$2_1 | 0] << 2;
         $44($8_1, 1054825, 5, HEAP32[$0_1 + 1059704 >> 2], HEAP32[$0_1 + 1059676 >> 2]);
         $0_1 = HEAP32[$4_1 >> 2];
         $46($8_1, 1054830, 5, $0_1, $0_1 >> 31);
         $47($8_1, 125);
         $0_1 = HEAP32[$1_1 + 12 >> 2];
         if (($0_1 | 0) == HEAP32[$1_1 + 4 >> 2]) {
          $2($8_1, $0_1, 1, 1, 1)
         }
         $4_1 = $4_1 + 8 | 0;
         HEAP8[$0_1 + HEAP32[$1_1 + 8 >> 2] | 0] = 44;
         $3_1 = $0_1 + 1 | 0;
         HEAP32[$1_1 + 12 >> 2] = $3_1;
         $6_1 = $6_1 - 8 | 0;
         if ($6_1) {
          continue
         }
         break;
        };
       }
       $0_1 = $1_1 + 4 | 0;
       $47($0_1, 93);
       $47($0_1, 125);
       $2_1 = HEAP32[$1_1 + 12 >> 2];
       if (($2_1 | 0) == HEAP32[$1_1 + 4 >> 2]) {
        $2($0_1, $2_1, 1, 1, 1)
       }
       HEAP8[$2_1 + HEAP32[$1_1 + 8 >> 2] | 0] = 44;
       $3_1 = $2_1 + 1 | 0;
       HEAP32[$1_1 + 12 >> 2] = $3_1;
       $9_1 = $9_1 + 52 | 0;
       if (($5_1 | 0) != ($9_1 | 0)) {
        continue
       }
       break;
      };
     }
     $0_1 = $1_1 + 4 | 0;
     $47($0_1, 93);
     $2_1 = HEAP32[$1_1 + 12 >> 2];
     if (($2_1 | 0) == HEAP32[$1_1 + 4 >> 2]) {
      $2($0_1, $2_1, 1, 1, 1)
     }
     HEAP8[$2_1 + HEAP32[$1_1 + 8 >> 2] | 0] = 44;
     HEAP32[$1_1 + 12 >> 2] = $2_1 + 1;
     $0_1 = $1_1 + 4 | 0;
     $1($0_1, 1054796, 6);
     $2_1 = HEAP32[$1_1 + 12 >> 2];
     if (($2_1 | 0) == HEAP32[$1_1 + 4 >> 2]) {
      $2($0_1, $2_1, 1, 1, 1)
     }
     HEAP8[$2_1 + HEAP32[$1_1 + 8 >> 2] | 0] = 91;
     $3_1 = $2_1 + 1 | 0;
     HEAP32[$1_1 + 12 >> 2] = $3_1;
     $0_1 = HEAP32[$7_1 + 272 >> 2];
     if ($0_1) {
      $6_1 = HEAP32[$7_1 + 268 >> 2];
      $5_1 = $6_1 + Math_imul($0_1, 52) | 0;
      while (1) {
       if (HEAP32[$1_1 + 4 >> 2] == ($3_1 | 0)) {
        $2($1_1 + 4 | 0, $3_1, 1, 1, 1)
       }
       HEAP8[HEAP32[$1_1 + 8 >> 2] + $3_1 | 0] = 123;
       HEAP32[$1_1 + 12 >> 2] = $3_1 + 1;
       $2_1 = $1_1 + 4 | 0;
       $44($2_1, 1054367, 4, HEAP32[$6_1 + 12 >> 2], HEAP32[$6_1 + 16 >> 2]);
       $43($2_1, 1054063, 1, HEAPF32[$6_1 + 24 >> 2]);
       $43($2_1, 1054064, 1, HEAPF32[$6_1 + 28 >> 2]);
       $0_1 = HEAP32[$6_1 + 32 >> 2];
       $46($2_1, 1054807, 4, $0_1, $0_1 >> 31);
       $1($2_1, 1054811, 5);
       $0_1 = HEAP32[$1_1 + 12 >> 2];
       if (($0_1 | 0) == HEAP32[$1_1 + 4 >> 2]) {
        $2($2_1, $0_1, 1, 1, 1)
       }
       HEAP8[$0_1 + HEAP32[$1_1 + 8 >> 2] | 0] = 91;
       $3_1 = $0_1 + 1 | 0;
       HEAP32[$1_1 + 12 >> 2] = $3_1;
       $0_1 = HEAP32[$6_1 + 8 >> 2];
       if ($0_1) {
        $4_1 = HEAP32[$6_1 + 4 >> 2];
        $2_1 = $4_1 + ($0_1 << 3) | 0;
        while (1) {
         $15_1 = HEAPF32[$4_1 + 4 >> 2];
         $16_1 = HEAPF32[$4_1 >> 2];
         if (HEAP32[$1_1 + 4 >> 2] == ($3_1 | 0)) {
          $2($1_1 + 4 | 0, $3_1, 1, 1, 1)
         }
         HEAP8[HEAP32[$1_1 + 8 >> 2] + $3_1 | 0] = 91;
         HEAP32[$1_1 + 12 >> 2] = $3_1 + 1;
         $0_1 = $1_1 + 4 | 0;
         $40($0_1, $16_1);
         $8_1 = HEAP32[$1_1 + 12 >> 2];
         if (($8_1 | 0) == HEAP32[$1_1 + 4 >> 2]) {
          $2($0_1, $8_1, 1, 1, 1)
         }
         HEAP8[$8_1 + HEAP32[$1_1 + 8 >> 2] | 0] = 44;
         HEAP32[$1_1 + 12 >> 2] = $8_1 + 1;
         $0_1 = $1_1 + 4 | 0;
         $40($0_1, $15_1);
         $3_1 = HEAP32[$1_1 + 12 >> 2];
         if (HEAP32[$1_1 + 4 >> 2] - $3_1 >>> 0 <= 1) {
          $2($0_1, $3_1, 2, 1, 1);
          $3_1 = HEAP32[$1_1 + 12 >> 2];
         }
         $0_1 = HEAP32[$1_1 + 8 >> 2] + $3_1 | 0;
         HEAP8[$0_1 | 0] = 93;
         HEAP8[$0_1 + 1 | 0] = 44;
         $3_1 = $3_1 + 2 | 0;
         HEAP32[$1_1 + 12 >> 2] = $3_1;
         $4_1 = $4_1 + 8 | 0;
         if (($2_1 | 0) != ($4_1 | 0)) {
          continue
         }
         break;
        };
       }
       $0_1 = $1_1 + 4 | 0;
       $47($0_1, 93);
       $47($0_1, 125);
       $2_1 = HEAP32[$1_1 + 12 >> 2];
       if (($2_1 | 0) == HEAP32[$1_1 + 4 >> 2]) {
        $2($0_1, $2_1, 1, 1, 1)
       }
       HEAP8[$2_1 + HEAP32[$1_1 + 8 >> 2] | 0] = 44;
       $3_1 = $2_1 + 1 | 0;
       HEAP32[$1_1 + 12 >> 2] = $3_1;
       $6_1 = $6_1 + 52 | 0;
       if (($5_1 | 0) != ($6_1 | 0)) {
        continue
       }
       break;
      };
     }
     $0_1 = $1_1 + 4 | 0;
     $47($0_1, 93);
     $2_1 = HEAP32[$1_1 + 12 >> 2];
     if (($2_1 | 0) == HEAP32[$1_1 + 4 >> 2]) {
      $2($0_1, $2_1, 1, 1, 1)
     }
     HEAP8[$2_1 + HEAP32[$1_1 + 8 >> 2] | 0] = 44;
     HEAP32[$1_1 + 12 >> 2] = $2_1 + 1;
     $0_1 = $1_1 + 4 | 0;
     $1($0_1, 1054602, 7);
     $2_1 = HEAP32[$1_1 + 12 >> 2];
     if (($2_1 | 0) == HEAP32[$1_1 + 4 >> 2]) {
      $2($0_1, $2_1, 1, 1, 1)
     }
     HEAP8[$2_1 + HEAP32[$1_1 + 8 >> 2] | 0] = 91;
     $4_1 = $2_1 + 1 | 0;
     HEAP32[$1_1 + 12 >> 2] = $4_1;
     $0_1 = HEAP32[$7_1 + 284 >> 2];
     if ($0_1) {
      $3_1 = HEAP32[$7_1 + 280 >> 2];
      $2_1 = $3_1 + Math_imul($0_1, 20) | 0;
      while (1) {
       if (HEAP32[$1_1 + 4 >> 2] == ($4_1 | 0)) {
        $2($1_1 + 4 | 0, $4_1, 1, 1, 1)
       }
       HEAP8[HEAP32[$1_1 + 8 >> 2] + $4_1 | 0] = 91;
       HEAP32[$1_1 + 12 >> 2] = $4_1 + 1;
       $0_1 = $1_1 + 4 | 0;
       $40($0_1, HEAPF32[$3_1 >> 2]);
       $5_1 = HEAP32[$1_1 + 12 >> 2];
       if (($5_1 | 0) == HEAP32[$1_1 + 4 >> 2]) {
        $2($0_1, $5_1, 1, 1, 1)
       }
       HEAP8[$5_1 + HEAP32[$1_1 + 8 >> 2] | 0] = 44;
       HEAP32[$1_1 + 12 >> 2] = $5_1 + 1;
       $0_1 = $1_1 + 4 | 0;
       $40($0_1, HEAPF32[$3_1 + 4 >> 2]);
       $5_1 = HEAP32[$1_1 + 12 >> 2];
       if (($5_1 | 0) == HEAP32[$1_1 + 4 >> 2]) {
        $2($0_1, $5_1, 1, 1, 1)
       }
       HEAP8[$5_1 + HEAP32[$1_1 + 8 >> 2] | 0] = 44;
       HEAP32[$1_1 + 12 >> 2] = $5_1 + 1;
       $0_1 = $1_1 + 4 | 0;
       $40($0_1, HEAPF32[$3_1 + 8 >> 2]);
       $5_1 = HEAP32[$1_1 + 12 >> 2];
       if (($5_1 | 0) == HEAP32[$1_1 + 4 >> 2]) {
        $2($0_1, $5_1, 1, 1, 1)
       }
       HEAP8[$5_1 + HEAP32[$1_1 + 8 >> 2] | 0] = 44;
       HEAP32[$1_1 + 12 >> 2] = $5_1 + 1;
       $0_1 = $1_1 + 4 | 0;
       $40($0_1, HEAPF32[$3_1 + 12 >> 2]);
       $4_1 = HEAP32[$1_1 + 12 >> 2];
       if (HEAP32[$1_1 + 4 >> 2] - $4_1 >>> 0 <= 1) {
        $2($0_1, $4_1, 2, 1, 1);
        $4_1 = HEAP32[$1_1 + 12 >> 2];
       }
       $0_1 = HEAP32[$1_1 + 8 >> 2] + $4_1 | 0;
       HEAP8[$0_1 | 0] = 93;
       HEAP8[$0_1 + 1 | 0] = 44;
       $4_1 = $4_1 + 2 | 0;
       HEAP32[$1_1 + 12 >> 2] = $4_1;
       $3_1 = $3_1 + 20 | 0;
       if (($2_1 | 0) != ($3_1 | 0)) {
        continue
       }
       break;
      };
     }
     $0_1 = $1_1 + 4 | 0;
     $47($0_1, 93);
     $2_1 = HEAP32[$1_1 + 12 >> 2];
     if (($2_1 | 0) == HEAP32[$1_1 + 4 >> 2]) {
      $2($0_1, $2_1, 1, 1, 1)
     }
     HEAP8[$2_1 + HEAP32[$1_1 + 8 >> 2] | 0] = 44;
     HEAP32[$1_1 + 12 >> 2] = $2_1 + 1;
     $0_1 = $1_1 + 4 | 0;
     $1($0_1, 1054802, 5);
     $2_1 = HEAP32[$1_1 + 12 >> 2];
     if (($2_1 | 0) == HEAP32[$1_1 + 4 >> 2]) {
      $2($0_1, $2_1, 1, 1, 1)
     }
     HEAP8[$2_1 + HEAP32[$1_1 + 8 >> 2] | 0] = 91;
     $4_1 = $2_1 + 1 | 0;
     HEAP32[$1_1 + 12 >> 2] = $4_1;
     $0_1 = HEAP32[$7_1 + 296 >> 2];
     if ($0_1) {
      $6_1 = Math_imul($0_1, 12);
      $3_1 = HEAP32[$7_1 + 292 >> 2];
      while (1) {
       if (HEAP32[$1_1 + 4 >> 2] == ($4_1 | 0)) {
        $2($1_1 + 4 | 0, $4_1, 1, 1, 1)
       }
       HEAP8[HEAP32[$1_1 + 8 >> 2] + $4_1 | 0] = 91;
       HEAP32[$1_1 + 12 >> 2] = $4_1 + 1;
       $2_1 = $1_1 + 4 | 0;
       $0_1 = HEAPU8[$3_1 + 8 | 0] << 2;
       $45($2_1, HEAP32[$0_1 + 1059540 >> 2], HEAP32[$0_1 + 1059460 >> 2]);
       $0_1 = HEAP32[$1_1 + 12 >> 2];
       if (($0_1 | 0) == HEAP32[$1_1 + 4 >> 2]) {
        $2($2_1, $0_1, 1, 1, 1)
       }
       HEAP8[$0_1 + HEAP32[$1_1 + 8 >> 2] | 0] = 44;
       HEAP32[$1_1 + 12 >> 2] = $0_1 + 1;
       $0_1 = $1_1 + 4 | 0;
       $40($0_1, HEAPF32[$3_1 >> 2]);
       $2_1 = HEAP32[$1_1 + 12 >> 2];
       if (($2_1 | 0) == HEAP32[$1_1 + 4 >> 2]) {
        $2($0_1, $2_1, 1, 1, 1)
       }
       HEAP8[$2_1 + HEAP32[$1_1 + 8 >> 2] | 0] = 44;
       HEAP32[$1_1 + 12 >> 2] = $2_1 + 1;
       $0_1 = $1_1 + 4 | 0;
       $40($0_1, HEAPF32[$3_1 + 4 >> 2]);
       $3_1 = $3_1 + 12 | 0;
       $4_1 = HEAP32[$1_1 + 12 >> 2];
       if (HEAP32[$1_1 + 4 >> 2] - $4_1 >>> 0 <= 1) {
        $2($0_1, $4_1, 2, 1, 1);
        $4_1 = HEAP32[$1_1 + 12 >> 2];
       }
       $0_1 = HEAP32[$1_1 + 8 >> 2] + $4_1 | 0;
       HEAP8[$0_1 | 0] = 93;
       HEAP8[$0_1 + 1 | 0] = 44;
       $4_1 = $4_1 + 2 | 0;
       HEAP32[$1_1 + 12 >> 2] = $4_1;
       $6_1 = $6_1 - 12 | 0;
       if ($6_1) {
        continue
       }
       break;
      };
     }
     $0_1 = $1_1 + 4 | 0;
     $47($0_1, 93);
     $47($0_1, 125);
     HEAP32[$12_1 + 8 >> 2] = HEAP32[$1_1 + 12 >> 2];
     $0_1 = HEAP32[$1_1 + 8 >> 2];
     HEAP32[$12_1 >> 2] = HEAP32[$1_1 + 4 >> 2];
     HEAP32[$12_1 + 4 >> 2] = $0_1;
     global$0 = $1_1 + 16 | 0;
     $3_1 = HEAP32[$10_1 + 24 >> 2];
     break block2;
    }
    $3_1 = 26;
    $5_1 = $92(26, 1);
    if (!$5_1) {
     break block3
    }
    $0_1 = HEAPU8[1050912] | HEAPU8[1050913] << 8;
    HEAP8[$5_1 + 24 | 0] = $0_1;
    HEAP8[$5_1 + 25 | 0] = $0_1 >>> 8;
    $0_1 = HEAPU8[1050908] | HEAPU8[1050909] << 8 | (HEAPU8[1050910] << 16 | HEAPU8[1050911] << 24);
    $4_1 = 0;
    $2_1 = $4_1 | (HEAPU8[1050904] | HEAPU8[1050905] << 8 | (HEAPU8[1050906] << 16 | HEAPU8[1050907] << 24));
    HEAP8[$5_1 + 16 | 0] = $2_1;
    HEAP8[$5_1 + 17 | 0] = $2_1 >>> 8;
    HEAP8[$5_1 + 18 | 0] = $2_1 >>> 16;
    HEAP8[$5_1 + 19 | 0] = $2_1 >>> 24;
    HEAP8[$5_1 + 20 | 0] = $0_1;
    HEAP8[$5_1 + 21 | 0] = $0_1 >>> 8;
    HEAP8[$5_1 + 22 | 0] = $0_1 >>> 16;
    HEAP8[$5_1 + 23 | 0] = $0_1 >>> 24;
    $0_1 = HEAPU8[1050900] | HEAPU8[1050901] << 8 | (HEAPU8[1050902] << 16 | HEAPU8[1050903] << 24);
    $2_1 = HEAPU8[1050896] | HEAPU8[1050897] << 8 | (HEAPU8[1050898] << 16 | HEAPU8[1050899] << 24);
    HEAP8[$5_1 + 8 | 0] = $2_1;
    HEAP8[$5_1 + 9 | 0] = $2_1 >>> 8;
    HEAP8[$5_1 + 10 | 0] = $2_1 >>> 16;
    HEAP8[$5_1 + 11 | 0] = $2_1 >>> 24;
    HEAP8[$5_1 + 12 | 0] = $0_1;
    HEAP8[$5_1 + 13 | 0] = $0_1 >>> 8;
    HEAP8[$5_1 + 14 | 0] = $0_1 >>> 16;
    HEAP8[$5_1 + 15 | 0] = $0_1 >>> 24;
    $0_1 = HEAPU8[1050892] | HEAPU8[1050893] << 8 | (HEAPU8[1050894] << 16 | HEAPU8[1050895] << 24);
    $2_1 = HEAPU8[1050888] | HEAPU8[1050889] << 8 | (HEAPU8[1050890] << 16 | HEAPU8[1050891] << 24);
    HEAP8[$5_1 | 0] = $2_1;
    HEAP8[$5_1 + 1 | 0] = $2_1 >>> 8;
    HEAP8[$5_1 + 2 | 0] = $2_1 >>> 16;
    HEAP8[$5_1 + 3 | 0] = $2_1 >>> 24;
    HEAP8[$5_1 + 4 | 0] = $0_1;
    HEAP8[$5_1 + 5 | 0] = $0_1 >>> 8;
    HEAP8[$5_1 + 6 | 0] = $0_1 >>> 16;
    HEAP8[$5_1 + 7 | 0] = $0_1 >>> 24;
    HEAP32[$10_1 + 24 >> 2] = 26;
    HEAP32[$10_1 + 20 >> 2] = $5_1;
    HEAP32[$10_1 + 16 >> 2] = 26;
   }
   HEAP8[$11_1 | 0] = 0;
   $50($10_1, 1064036);
   $2_1 = HEAP32[$10_1 + 4 >> 2];
   $10($2_1 + 4 | 0, 1, 1);
   HEAP8[$2_1 | 0] = 0;
   HEAP32[$2_1 + 12 >> 2] = HEAP32[$10_1 + 24 >> 2];
   $0_1 = HEAP32[$10_1 + 20 >> 2];
   HEAP32[$2_1 + 4 >> 2] = HEAP32[$10_1 + 16 >> 2];
   HEAP32[$2_1 + 8 >> 2] = $0_1;
   global$0 = $10_1 + 32 | 0;
   return $3_1 | 0;
  }
  $117(1, 26);
  wasm2js_trap();
 }
 
 function $84($0_1, $1_1, $2_1, $3_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = Math_fround($2_1);
  $3_1 = Math_fround($3_1);
  var $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = Math_fround(0), $8_1 = 0, $9_1 = 0, $10_1 = Math_fround(0), $11_1 = 0, $12_1 = Math_fround(0), $13_1 = Math_fround(0), $14_1 = 0, $15_1 = 0, $16_1 = Math_fround(0), $17_1 = 0, $18_1 = 0, $19_1 = Math_fround(0), $20_1 = Math_fround(0), $21_1 = 0, $22_1 = Math_fround(0), $23_1 = 0, $24_1 = 0, $25_1 = 0, $26_1 = Math_fround(0), $27_1 = Math_fround(0), $28_1 = 0, $29_1 = 0, $30_1 = 0, $31_1 = Math_fround(0), $32_1 = 0, $33_1 = 0, $34_1 = 0, $35_1 = Math_fround(0), $36_1 = Math_fround(0), $37_1 = 0, $38_1 = 0, $39_1 = 0, $40_1 = 0, $41_1 = 0, $42_1 = Math_fround(0), $43_1 = 0, $44_1 = Math_fround(0), $45_1 = Math_fround(0), $46_1 = Math_fround(0), $47_1 = 0, $48_1 = Math_fround(0), $49_1 = Math_fround(0), $50_1 = 0, $51_1 = 0, $52_1 = 0, $53_1 = Math_fround(0), $54_1 = Math_fround(0), wasm2js_i32$0 = 0, wasm2js_f32$0 = Math_fround(0);
  $25_1 = global$0 + -64 | 0;
  global$0 = $25_1;
  HEAP32[$25_1 + 40 >> 2] = $0_1;
  HEAP8[$25_1 + 51 | 0] = ($1_1 & 128) >>> 7;
  HEAP8[$25_1 + 50 | 0] = $1_1 >>> 6 & 1;
  HEAP8[$25_1 + 49 | 0] = $1_1 >>> 5 & 1;
  HEAP8[$25_1 + 48 | 0] = $1_1 >>> 4 & 1;
  HEAP8[$25_1 + 47 | 0] = $1_1 >>> 3 & 1;
  HEAP8[$25_1 + 46 | 0] = $1_1 >>> 2 & 1;
  HEAP8[$25_1 + 45 | 0] = $1_1 >>> 1 & 1;
  HEAP8[$25_1 + 44 | 0] = $1_1 & 1;
  if (HEAPU8[1064096] != 3) {
   $3()
  }
  $50($25_1 + 16 | 0, 1064056);
  block291 : {
   $39_1 = HEAP32[$25_1 + 20 >> 2];
   $4_1 = $5($39_1 + 8 | 0, $25_1 + 40 | 0);
   block290 : {
    if ($4_1) {
     $37_1 = $25_1 + 52 | 0;
     $5_1 = global$0 - 144 | 0;
     global$0 = $5_1;
     $32_1 = HEAPU8[$4_1 + 664 | 0];
     $21_1 = $25_1 + 44 | 0;
     $23_1 = HEAPU8[$21_1 + 4 | 0];
     HEAP8[$4_1 + 664 | 0] = $23_1;
     $9_1 = HEAPU8[$4_1 + 665 | 0];
     $11_1 = HEAPU8[$21_1 + 6 | 0];
     HEAP8[$4_1 + 665 | 0] = $11_1;
     $8_1 = HEAPU8[$4_1 + 666 | 0];
     $0_1 = HEAPU8[$21_1 + 7 | 0];
     HEAP8[$4_1 + 666 | 0] = $0_1;
     $14_1 = HEAPU8[$4_1 + 668 | 0];
     $33_1 = HEAPU8[$21_1 + 5 | 0];
     HEAP8[$4_1 + 668 | 0] = $33_1;
     $34_1 = HEAPU8[$4_1 + 667 | 0];
     $29_1 = HEAPU8[$21_1 + 2 | 0];
     HEAP8[$4_1 + 667 | 0] = $29_1;
     $6_1 = HEAP32[$4_1 + 92 >> 2];
     $1_1 = HEAP32[$4_1 + 88 >> 2] + 1 | 0;
     $6_1 = $1_1 ? $6_1 : $6_1 + 1 | 0;
     HEAP32[$4_1 + 88 >> 2] = $1_1;
     HEAP32[$4_1 + 92 >> 2] = $6_1;
     HEAP32[$5_1 + 16 >> 2] = 0;
     HEAP32[$5_1 + 8 >> 2] = 0;
     HEAP32[$5_1 + 12 >> 2] = 8;
     $1_1 = HEAP32[$4_1 + 596 >> 2];
     if (($1_1 | 0) > 0) {
      HEAP32[$4_1 + 596 >> 2] = $1_1 - 1
     }
     $7_1 = HEAPF32[$4_1 + 592 >> 2];
     if ($7_1 > Math_fround(0.0)) {
      $7_1 = Math_fround($7_1 + Math_fround(-.5));
      $7_1 = $7_1 != $7_1 ? Math_fround(0.0) : $7_1;
      HEAPF32[$4_1 + 592 >> 2] = $7_1 > Math_fround(0.0) ? $7_1 : Math_fround(0.0);
     }
     $1_1 = HEAP32[$4_1 + 644 >> 2];
     block : {
      if (($1_1 | 0) <= 0) {
       break block
      }
      $1_1 = $1_1 - 1 | 0;
      HEAP32[$4_1 + 644 >> 2] = $1_1;
      if ($1_1) {
       break block
      }
      HEAP32[$4_1 + 640 >> 2] = 0;
     }
     block274 : {
      block250 : {
       block158 : {
        block3 : {
         block2 : {
          block1 : {
           if (!HEAPU8[$4_1 + 662 | 0]) {
            if (HEAPU8[$4_1 + 660 | 0]) {
             break block1
            }
            break block2;
           }
           $0_1 = HEAP32[$4_1 + 608 >> 2] + 1 | 0;
           HEAP32[$4_1 + 608 >> 2] = $0_1;
           if (!(($0_1 | 0) % 10 | 0)) {
            HEAP8[$5_1 + 56 | 0] = 12;
            HEAP8[$5_1 + 57 | 0] = 5;
            HEAP8[$5_1 + 58 | 0] = 1;
            HEAP8[$5_1 + 59 | 0] = 6;
            $1_1 = HEAPU8[($5_1 + 56 | 0) + (($0_1 >>> 0) / 10 & 3) | 0];
            $7_1 = Math_fround($0_1 | 0);
            $10_1 = $158(Math_fround($7_1 * Math_fround(.30000001192092896)));
            $12_1 = HEAPF32[$4_1 + 560 >> 2];
            $13($4_1, 0, Math_fround(Math_fround($157(Math_fround($7_1 * Math_fround(.699999988079071))) * Math_fround(90.0)) + HEAPF32[$4_1 + 556 >> 2]), Math_fround(Math_fround($12_1 + Math_fround(-90.0)) + Math_fround($10_1 * Math_fround(-30.0))), $1_1, 16);
            $0_1 = HEAP32[$4_1 + 608 >> 2];
           }
           if (($0_1 | 0) < 261) {
            break block3
           }
           HEAP8[$4_1 + 663 | 0] = 1;
           break block3;
          }
          $6_1 = HEAP32[$4_1 + 576 >> 2] + 1 | 0;
          HEAP32[$4_1 + 576 >> 2] = $6_1;
          $1_1 = HEAP32[$4_1 + 580 >> 2];
          if ($1_1) {
           $1_1 = Math_fround(Math_fround(($6_1 >>> 0) % ($1_1 >>> 0) >>> 0) / Math_fround($1_1 >>> 0)) > Math_fround(.6200000047683716);
           if (!(($1_1 ^ HEAPU8[$4_1 + 661 | 0]) & 1)) {
            break block2
           }
           HEAP8[$4_1 + 661 | 0] = $1_1;
           block4 : {
            if (!$1_1) {
             $16($4_1, 1051028, 43, 240);
             $24_1 = 10;
             $1_1 = 1051e3;
             break block4;
            }
            $16($4_1, 1051071, 71, 240);
            $24_1 = 11;
            $1_1 = 1051142;
           }
           $14($5_1 + 8 | 0);
           $6_1 = HEAP32[$5_1 + 12 >> 2];
           HEAP32[$6_1 + 8 >> 2] = $24_1;
           HEAP32[$6_1 + 4 >> 2] = $1_1;
           HEAP32[$6_1 >> 2] = 0;
           HEAP32[$5_1 + 16 >> 2] = 1;
           break block2;
          }
          $132(1060997, 115, 1051012);
          wasm2js_trap();
         }
         block6 : {
          $1_1 = HEAP32[$4_1 + 504 >> 2];
          if (($1_1 | 0) <= 0) {
           $1_1 = HEAP32[$4_1 + 444 >> 2];
           if (($1_1 | 0) > 0) {
            HEAP32[$4_1 + 444 >> 2] = $1_1 - 1
           }
           $1_1 = HEAP32[$4_1 + 468 >> 2];
           if (($1_1 | 0) > 0) {
            HEAP32[$4_1 + 468 >> 2] = $1_1 - 1
           }
           $1_1 = HEAP32[$4_1 + 456 >> 2];
           if (($1_1 | 0) > 0) {
            HEAP32[$4_1 + 456 >> 2] = $1_1 - 1
           }
           $1_1 = HEAP32[$4_1 + 472 >> 2];
           if (($1_1 | 0) > 0) {
            HEAP32[$4_1 + 472 >> 2] = $1_1 - 1
           }
           $1_1 = HEAP32[$4_1 + 476 >> 2];
           if (($1_1 | 0) > 0) {
            HEAP32[$4_1 + 476 >> 2] = $1_1 - 1
           }
           $1_1 = HEAP32[$4_1 + 480 >> 2];
           if (($1_1 | 0) > 0) {
            HEAP32[$4_1 + 480 >> 2] = $1_1 - 1
           }
           $1_1 = HEAP32[$4_1 + 484 >> 2];
           if (($1_1 | 0) > 0) {
            HEAP32[$4_1 + 484 >> 2] = $1_1 - 1
           }
           $1_1 = HEAP32[$4_1 + 492 >> 2];
           if (($1_1 | 0) > 0) {
            HEAP32[$4_1 + 492 >> 2] = $1_1 - 1
           }
           HEAP32[$4_1 + 488 >> 2] = HEAP32[$4_1 + 488 >> 2] + 1;
           $1_1 = $0_1 & 1 ? HEAP32[$4_1 + 620 >> 2] + 1 | 0 : 0;
           HEAP32[$4_1 + 620 >> 2] = $1_1;
           block5 : {
            if (($1_1 | 0) != 100) {
             break block5
            }
            if (!$15($4_1, HEAP32[$4_1 + 564 >> 2])) {
             break block5
            }
            HEAP32[$5_1 + 112 >> 2] = 6;
            HEAP32[$5_1 + 108 >> 2] = 1050942;
            HEAP32[$5_1 + 104 >> 2] = 1;
            HEAP32[$5_1 + 72 >> 2] = 6;
            HEAP32[$5_1 + 68 >> 2] = 1051153;
            HEAP32[$5_1 + 64 >> 2] = 0;
            HEAP32[$5_1 + 56 >> 2] = 0;
            HEAP32[$5_1 + 60 >> 2] = 2;
            $7($5_1 + 8 | 0, $5_1 + 56 | 0);
           }
           if (!($33_1 & 1)) {
            break block6
           }
           if ($14_1 & 1) {
            break block6
           }
           if (HEAP32[$4_1 + 484 >> 2] > 0) {
            break block6
           }
           if (HEAP8[$4_1 + 514 | 0] & 1) {
            break block6
           }
           $7_1 = Math_fround(1.0);
           block7 : {
            if (HEAPU8[$21_1 + 1 | 0]) {
             break block7
            }
            $7_1 = Math_fround(-1.0);
            if (HEAPU8[$21_1 | 0]) {
             break block7
            }
            $7_1 = HEAPF32[$4_1 + 420 >> 2];
           }
           HEAPF32[$4_1 + 420 >> 2] = $7_1;
           HEAP8[$4_1 + 513 | 0] = 0;
           HEAP8[$4_1 + 510 | 0] = 0;
           HEAPF32[$4_1 + 412 >> 2] = $7_1 * Math_fround(9.800000190734863);
           $1_1 = HEAPU8[$4_1 + 656 | 0];
           HEAP32[$4_1 + 484 >> 2] = $1_1 ? 18 : 34;
           HEAP32[$4_1 + 480 >> 2] = $1_1 ? 13 : 11;
           $10_1 = HEAPF32[$4_1 + 416 >> 2];
           $10_1 = $10_1 != $10_1 ? Math_fround(.5) : $10_1;
           HEAPF32[$4_1 + 416 >> 2] = $10_1 < Math_fround(.5) ? $10_1 : Math_fround(.5);
           $13($4_1, 2, Math_fround(Math_fround(HEAPF32[$4_1 + 396 >> 2] + Math_fround(HEAPF32[$4_1 + 404 >> 2] * Math_fround(.5))) + Math_fround($7_1 * Math_fround(-10.0))), Math_fround(Math_fround(HEAPF32[$4_1 + 400 >> 2] + Math_fround(HEAPF32[$4_1 + 408 >> 2] * Math_fround(.5))) + Math_fround(8.0)), 5, 8);
           HEAP32[$5_1 + 112 >> 2] = 5;
           HEAP32[$5_1 + 108 >> 2] = 1051168;
           HEAP32[$5_1 + 104 >> 2] = 1;
           HEAP32[$5_1 + 72 >> 2] = 9;
           HEAP32[$5_1 + 68 >> 2] = 1051159;
           HEAP32[$5_1 + 64 >> 2] = 0;
           HEAP32[$5_1 + 56 >> 2] = 0;
           HEAP32[$5_1 + 60 >> 2] = 2;
           $7($5_1 + 8 | 0, $5_1 + 56 | 0);
           break block6;
          }
          $0_1 = $1_1 - 1 | 0;
          HEAP32[$4_1 + 504 >> 2] = $0_1;
          $7_1 = Math_fround(HEAPF32[$4_1 + 416 >> 2] + Math_fround(.30000001192092896));
          $7_1 = $7_1 != $7_1 ? Math_fround(6.0) : $7_1;
          $7_1 = $7_1 < Math_fround(6.0) ? $7_1 : Math_fround(6.0);
          HEAPF32[$4_1 + 416 >> 2] = $7_1;
          HEAPF32[$4_1 + 400 >> 2] = HEAPF32[$4_1 + 400 >> 2] + $7_1;
          if ($0_1) {
           break block3
          }
          $0_1 = HEAP32[$4_1 + 564 >> 2];
          $1_1 = HEAP32[$4_1 + 200 >> 2];
          if ($0_1 >>> 0 < $1_1 >>> 0) {
           HEAP32[$4_1 + 412 >> 2] = 0;
           HEAP32[$4_1 + 416 >> 2] = 0;
           HEAP8[$4_1 + 516 | 0] = 0;
           HEAP32[$4_1 + 504 >> 2] = 0;
           HEAP32[$4_1 + 444 >> 2] = 90;
           HEAP8[$4_1 + 513 | 0] = 0;
           HEAP8[$4_1 + 510 | 0] = 0;
           HEAP32[$4_1 + 480 >> 2] = 0;
           HEAP32[$4_1 + 436 >> 2] = HEAP32[$4_1 + 440 >> 2];
           HEAP32[$4_1 + 448 >> 2] = HEAP32[$4_1 + 452 >> 2];
           $0_1 = HEAP32[$4_1 + 196 >> 2] + Math_imul($0_1, 24) | 0;
           $7_1 = Math_fround(HEAPF32[$0_1 + 16 >> 2] - HEAPF32[$4_1 + 408 >> 2]);
           HEAPF32[$4_1 + 400 >> 2] = $7_1;
           $10_1 = Math_fround(Math_fround(HEAPF32[$0_1 + 12 >> 2] + Math_fround(HEAPF32[$4_1 + 404 >> 2] * Math_fround(-.5))) + Math_fround(26.0));
           HEAPF32[$4_1 + 396 >> 2] = $10_1;
           HEAPF32[$4_1 + 500 >> 2] = $7_1;
           HEAPF32[$4_1 + 496 >> 2] = $10_1;
           $0_1 = HEAP32[$4_1 + 568 >> 2];
           $1_1 = ($0_1 | 0) / 10 | 0;
           $1_1 = ($1_1 | 0) >= 15 ? 15 : $1_1;
           HEAP32[$5_1 + 24 >> 2] = $1_1;
           if (($0_1 | 0) < 10) {
            break block3
           }
           HEAP32[$4_1 + 568 >> 2] = $0_1 - $1_1;
           HEAP32[$5_1 + 48 >> 2] = 2;
           HEAP32[$5_1 + 44 >> 2] = $5_1 + 24;
           $0_1 = $5_1 + 56 | 0;
           $121($0_1, 1050396, $5_1 + 44 | 0);
           $16($4_1, HEAP32[$5_1 + 60 >> 2], HEAP32[$5_1 + 64 >> 2], 200);
           $10($0_1, 1, 1);
           break block3;
          }
          $135($0_1, $1_1, 1051312);
          wasm2js_trap();
         }
         $8_1 = $8_1 ^ 1;
         $9_1 = $9_1 ^ 1;
         block8 : {
          if (HEAPU8[$4_1 + 511 | 0]) {
           break block8
          }
          if (HEAP8[$4_1 + 514 | 0] & 1) {
           break block8
          }
          if (HEAP8[$4_1 + 513 | 0] & 1) {
           break block8
          }
          if (HEAPU8[$4_1 + 510 | 0]) {
           break block8
          }
          if (!(HEAP8[$21_1 + 3 | 0] & 1)) {
           break block8
          }
          if (HEAP8[$4_1 + 516 | 0] & 1) {
           break block8
          }
          if (!(HEAPF32[$4_1 + 416 >> 2] > Math_fround(-4.0))) {
           break block8
          }
          HEAP32[$4_1 + 416 >> 2] = 1096286208;
          HEAP8[$4_1 + 516 | 0] = 1;
          HEAPF32[$4_1 + 412 >> 2] = HEAPF32[$4_1 + 412 >> 2] * Math_fround(.20000000298023224);
          $1_1 = HEAP32[$5_1 + 16 >> 2];
          if (($1_1 | 0) == HEAP32[$5_1 + 8 >> 2]) {
           $14($5_1 + 8 | 0)
          }
          $6_1 = HEAP32[$5_1 + 12 >> 2] + Math_imul($1_1, 40) | 0;
          HEAP32[$6_1 + 8 >> 2] = 12;
          HEAP32[$6_1 + 4 >> 2] = 1051173;
          HEAP32[$6_1 >> 2] = 0;
          HEAP32[$5_1 + 16 >> 2] = $1_1 + 1;
         }
         $15_1 = $0_1 & $8_1;
         $0_1 = $9_1 & $11_1;
         $6_1 = HEAPU8[$21_1 + 4 | 0] | HEAPU8[$21_1 + 5 | 0] << 8 | (HEAPU8[$21_1 + 6 | 0] << 16 | HEAPU8[$21_1 + 7 | 0] << 24);
         $11_1 = $6_1;
         $8_1 = HEAPU8[$21_1 | 0] | HEAPU8[$21_1 + 1 | 0] << 8 | (HEAPU8[$21_1 + 2 | 0] << 16 | HEAPU8[$21_1 + 3 | 0] << 24);
         HEAP32[$5_1 + 24 >> 2] = $8_1;
         HEAP32[$5_1 + 28 >> 2] = $6_1;
         $24_1 = ($6_1 & 16777215) << 8 | $8_1 >>> 24;
         $1_1 = $6_1 >>> 16 | 0;
         block24 : {
          block12 : {
           block14 : {
            block16 : {
             block9 : {
              switch (HEAPU8[$4_1 + 669 | 0] - 1 | 0) {
              default:
               if (!($1_1 & 1)) {
                break block12
               }
               if (HEAP32[$4_1 + 468 >> 2] > 0) {
                break block12
               }
               $10_1 = Math_fround(HEAPF32[$4_1 + 408 >> 2] * Math_fround(.5));
               $13_1 = Math_fround(HEAPF32[$4_1 + 400 >> 2] + $10_1);
               $16_1 = Math_fround(HEAPF32[$4_1 + 404 >> 2] * Math_fround(.5));
               $19_1 = Math_fround(HEAPF32[$4_1 + 396 >> 2] + $16_1);
               $7_1 = Math_fround(1.0);
               block13 : {
                if ($24_1 & 1) {
                 break block13
                }
                $7_1 = Math_fround(-1.0);
                if ($8_1 & 65536) {
                 break block13
                }
                $12_1 = HEAPF32[$4_1 + 420 >> 2];
                $7_1 = Math_fround(0.0);
               }
               $12_1 = Math_fround(Math_floor(Math_fround(Math_fround($19_1 + Math_fround(Math_fround($16_1 + Math_fround(14.0)) * $12_1)) * Math_fround(.03125))));
               if (Math_fround(Math_abs($12_1)) < Math_fround(2147483648.0)) {
                $1_1 = ~~$12_1
               } else {
                $1_1 = -2147483648
               }
               $7_1 = Math_fround(Math_floor(Math_fround(Math_fround($13_1 + Math_fround(Math_fround($10_1 + Math_fround(14.0)) * $7_1)) * Math_fround(.03125))));
               if (Math_fround(Math_abs($7_1)) < Math_fround(2147483648.0)) {
                $6_1 = ~~$7_1
               } else {
                $6_1 = -2147483648
               }
               if (($1_1 | $6_1) < 0) {
                break block14
               }
               if (($1_1 | 0) >= HEAP32[$4_1 + 524 >> 2]) {
                break block14
               }
               if (($6_1 | 0) >= HEAP32[$4_1 + 528 >> 2]) {
                break block14
               }
               HEAP32[$4_1 + 472 >> 2] = 10;
               $12_1 = Math_fround(Math_fround($6_1 >>> 0) * Math_fround(32.0));
               $10_1 = Math_fround($12_1 + Math_fround(16.0));
               $7_1 = Math_fround(Math_fround(Math_fround($1_1 >>> 0) * Math_fround(32.0)) + Math_fround(16.0));
               $17_1 = HEAP32[$4_1 + 164 >> 2];
               if ($17_1) {
                $0_1 = 0;
                $9_1 = 66;
                while (1) {
                 block15 : {
                  $14_1 = HEAP32[$4_1 + 164 >> 2];
                  if ($14_1 >>> 0 > $0_1 >>> 0) {
                   $14_1 = HEAP32[$4_1 + 160 >> 2] + $9_1 | 0;
                   if (!HEAPU8[$14_1 | 0]) {
                    break block15
                   }
                   if (!(Math_fround(Math_abs(Math_fround($7_1 - Math_fround(HEAPF32[$14_1 - 62 >> 2] + Math_fround(HEAPF32[$14_1 - 54 >> 2] * Math_fround(.5)))))) < Math_fround(28.0))) {
                    break block15
                   }
                   if (!(Math_fround(Math_abs(Math_fround($10_1 - Math_fround(HEAPF32[$14_1 - 58 >> 2] + Math_fround(HEAPF32[$14_1 - 50 >> 2] * Math_fround(.5)))))) < Math_fround(28.0))) {
                    break block15
                   }
                   $18($4_1, $5_1 + 8 | 0, $0_1, 2, HEAPF32[$4_1 + 420 >> 2]);
                   break block15;
                  }
                  $135($0_1, $14_1, 1051836);
                  wasm2js_trap();
                 }
                 $9_1 = $9_1 + 72 | 0;
                 $0_1 = $0_1 + 1 | 0;
                 if (($17_1 | 0) != ($0_1 | 0)) {
                  continue
                 }
                 break;
                };
               }
               if (HEAPU8[$4_1 + 71 | 0] == 2) {
                break block16
               }
               if (HEAPU8[$4_1 + 69 | 0] != 1) {
                break block16
               }
               if (HEAP8[$4_1 + 70 | 0] & 1) {
                break block16
               }
               if (!(Math_fround(Math_abs(Math_fround($7_1 - Math_fround(HEAPF32[$4_1 + 16 >> 2] + Math_fround(HEAPF32[$4_1 + 24 >> 2] * Math_fround(.5)))))) < Math_fround(48.0))) {
                break block16
               }
               if (!(Math_fround(Math_abs(Math_fround($10_1 - Math_fround(HEAPF32[$4_1 + 20 >> 2] + Math_fround(HEAPF32[$4_1 + 28 >> 2] * Math_fround(.5)))))) < Math_fround(48.0))) {
                break block16
               }
               $19($4_1, $5_1 + 8 | 0, 1, 0, $4_1);
               break block16;
              case 1:
               if ($0_1 & HEAP32[$4_1 + 468 >> 2] <= 0) {
                $1_1 = HEAP32[$4_1 + 612 >> 2];
                HEAP32[$4_1 + 612 >> 2] = $1_1 + 1;
                $7_1 = HEAPU8[$4_1 + 658 | 0] ? Math_fround(170.0) : Math_fround(112.0);
                $10_1 = Math_fround(HEAPF32[$4_1 + 400 >> 2] + Math_fround(HEAPF32[$4_1 + 408 >> 2] * Math_fround(.5)));
                $12_1 = Math_fround(HEAPF32[$4_1 + 396 >> 2] + Math_fround(HEAPF32[$4_1 + 404 >> 2] * Math_fround(.5)));
                $0_1 = HEAP32[$4_1 + 308 >> 2];
                if (($0_1 | 0) == HEAP32[$4_1 + 300 >> 2]) {
                 $20($4_1 + 300 | 0)
                }
                HEAP32[$4_1 + 308 >> 2] = $0_1 + 1;
                $0_1 = HEAP32[$4_1 + 304 >> 2] + Math_imul($0_1, 36) | 0;
                HEAP8[$0_1 + 34 | 0] = 1;
                HEAP16[$0_1 + 32 >> 1] = 257;
                HEAPF32[$0_1 + 28 >> 2] = $7_1;
                HEAP32[$0_1 + 20 >> 2] = 20;
                HEAP32[$0_1 + 24 >> 2] = 20;
                HEAP32[$0_1 + 12 >> 2] = 0;
                HEAP32[$0_1 + 16 >> 2] = 0;
                HEAPF32[$0_1 + 8 >> 2] = $10_1;
                HEAPF32[$0_1 + 4 >> 2] = $12_1;
                HEAP32[$0_1 >> 2] = $1_1;
                block20 : {
                 block19 : {
                  block17 : {
                   $6_1 = HEAP32[$4_1 + 164 >> 2];
                   if ($6_1) {
                    $0_1 = 0;
                    $9_1 = 66;
                    $1_1 = $6_1;
                    while (1) {
                     if ($0_1 >>> 0 >= $1_1 >>> 0) {
                      break block17
                     }
                     $14_1 = HEAP32[$4_1 + 160 >> 2] + $9_1 | 0;
                     block18 : {
                      if (!HEAPU8[$14_1 | 0]) {
                       break block18
                      }
                      if ($21($4_1, $0_1)) {
                       break block18
                      }
                      $16_1 = Math_fround(Math_fround(HEAPF32[$14_1 - 62 >> 2] + Math_fround(HEAPF32[$14_1 - 54 >> 2] * Math_fround(.5))) - $12_1);
                      $19_1 = Math_fround(Math_fround(HEAPF32[$14_1 - 58 >> 2] + Math_fround(HEAPF32[$14_1 - 50 >> 2] * Math_fround(.5))) - $10_1);
                      $13_1 = $154($16_1, $19_1);
                      if (!($13_1 < $7_1)) {
                       break block18
                      }
                      $18($4_1, $5_1 + 8 | 0, $0_1, 1, $16_1 >= Math_fround(0.0) ? Math_fround(1.0) : Math_fround(-1.0));
                      $1_1 = HEAP32[$4_1 + 164 >> 2];
                      if ($1_1 >>> 0 <= $0_1 >>> 0) {
                       break block19
                      }
                      $14_1 = HEAP32[$4_1 + 160 >> 2] + $9_1 | 0;
                      $13_1 = $13_1 != $13_1 ? Math_fround(1.0) : $13_1;
                      $13_1 = $13_1 > Math_fround(1.0) ? $13_1 : Math_fround(1.0);
                      HEAPF32[$14_1 - 42 >> 2] = Math_fround($19_1 / $13_1) * Math_fround(6.0);
                      HEAPF32[$14_1 - 46 >> 2] = Math_fround($16_1 / $13_1) * Math_fround(6.0);
                     }
                     $9_1 = $9_1 + 72 | 0;
                     $0_1 = $0_1 + 1 | 0;
                     if (($6_1 | 0) != ($0_1 | 0)) {
                      continue
                     }
                     break;
                    };
                   }
                   if (HEAPU8[$4_1 + 71 | 0] == 2) {
                    break block20
                   }
                   if (HEAPU8[$4_1 + 69 | 0] != 1) {
                    break block20
                   }
                   if (HEAP8[$4_1 + 70 | 0] & 1) {
                    break block20
                   }
                   if (!($154(Math_fround(Math_fround(HEAPF32[$4_1 + 16 >> 2] + Math_fround(HEAPF32[$4_1 + 24 >> 2] * Math_fround(.5))) - $12_1), Math_fround(Math_fround(HEAPF32[$4_1 + 20 >> 2] + Math_fround(HEAPF32[$4_1 + 28 >> 2] * Math_fround(.5))) - $10_1)) < Math_fround($7_1 + Math_fround(10.0)))) {
                    break block20
                   }
                   $19($4_1, $5_1 + 8 | 0, 2, 0, $4_1);
                   break block20;
                  }
                  $135($0_1, $1_1, 1051660);
                  wasm2js_trap();
                 }
                 $135($0_1, $1_1, 1051676);
                 wasm2js_trap();
                }
                $13_1 = Math_fround(Math_floor(Math_fround($10_1 * Math_fround(.03125))));
                if (Math_fround(Math_abs($13_1)) < Math_fround(2147483648.0)) {
                 $1_1 = ~~$13_1
                } else {
                 $1_1 = -2147483648
                }
                $13_1 = Math_fround(Math_ceil(Math_fround($7_1 * Math_fround(.03125))));
                if (Math_fround(Math_abs($13_1)) < Math_fround(2147483648.0)) {
                 $0_1 = ~~$13_1
                } else {
                 $0_1 = -2147483648
                }
                $17_1 = $1_1 - $0_1 | 0;
                $9_1 = $0_1 + $1_1 | 0;
                block21 : {
                 if (($17_1 | 0) > ($9_1 | 0)) {
                  break block21
                 }
                 $13_1 = Math_fround(Math_floor(Math_fround($12_1 * Math_fround(.03125))));
                 if (Math_fround(Math_abs($13_1)) < Math_fround(2147483648.0)) {
                  $1_1 = ~~$13_1
                 } else {
                  $1_1 = -2147483648
                 }
                 $6_1 = $1_1 + $0_1 | 0;
                 $1_1 = $1_1 - $0_1 | 0;
                 while (1) {
                  block22 : {
                   if (($1_1 | 0) > ($6_1 | 0)) {
                    break block22
                   }
                   $13_1 = Math_fround(Math_fround(Math_fround(Math_fround($17_1 | 0) + Math_fround(.5)) * Math_fround(32.0)) - $10_1);
                   $0_1 = $1_1;
                   while (1) {
                    block23 : {
                     if (($22($4_1, $0_1, $17_1) & 255) != 21) {
                      break block23
                     }
                     if (!($154(Math_fround(Math_fround(Math_fround(Math_fround($0_1 | 0) + Math_fround(.5)) * Math_fround(32.0)) - $12_1), $13_1) < $7_1)) {
                      break block23
                     }
                     $23($4_1, $5_1 + 8 | 0, $0_1, $17_1);
                    }
                    if (($0_1 | 0) >= ($6_1 | 0)) {
                     break block22
                    }
                    $0_1 = (($0_1 | 0) < ($6_1 | 0)) + $0_1 | 0;
                    if (($6_1 | 0) >= ($0_1 | 0)) {
                     continue
                    }
                    break;
                   };
                  }
                  if (($9_1 | 0) <= ($17_1 | 0)) {
                   break block21
                  }
                  $17_1 = (($9_1 | 0) > ($17_1 | 0)) + $17_1 | 0;
                  if (($9_1 | 0) >= ($17_1 | 0)) {
                   continue
                  }
                  break;
                 };
                }
                $7_1 = HEAPF32[$4_1 + 592 >> 2];
                $7_1 = $7_1 != $7_1 ? Math_fround(3.5) : $7_1;
                HEAPF32[$4_1 + 592 >> 2] = $7_1 > Math_fround(3.5) ? $7_1 : Math_fround(3.5);
                HEAP32[$5_1 + 112 >> 2] = 6;
                HEAP32[$5_1 + 108 >> 2] = 1050942;
                HEAP32[$5_1 + 104 >> 2] = 1;
                HEAP32[$5_1 + 72 >> 2] = 12;
                HEAP32[$5_1 + 68 >> 2] = 1051648;
                HEAP32[$5_1 + 64 >> 2] = 0;
                HEAP32[$5_1 + 56 >> 2] = 0;
                HEAP32[$5_1 + 60 >> 2] = 2;
                $7($5_1 + 8 | 0, $5_1 + 56 | 0);
                HEAP32[$4_1 + 468 >> 2] = HEAPU8[$4_1 + 658 | 0] ? 18 : 28;
               }
               if (!($15_1 & HEAP32[$4_1 + 456 >> 2] <= 0)) {
                break block24
               }
               HEAP32[$4_1 + 456 >> 2] = 10;
               $0_1 = HEAPU8[$4_1 + 508 | 0];
               HEAP8[$4_1 + 508 | 0] = 0 - $0_1;
               HEAP32[$5_1 + 112 >> 2] = 4;
               HEAP32[$5_1 + 108 >> 2] = 1051560;
               HEAP32[$5_1 + 104 >> 2] = 1;
               HEAP32[$5_1 + 72 >> 2] = 13;
               HEAP32[$5_1 + 68 >> 2] = 1051547;
               HEAP32[$5_1 + 64 >> 2] = 0;
               HEAP32[$5_1 + 56 >> 2] = 0;
               HEAP32[$5_1 + 60 >> 2] = 2;
               $7($5_1 + 8 | 0, $5_1 + 56 | 0);
               $28_1 = ($0_1 | 0) == 255 ? 3 : 4;
               $13($4_1, 4, Math_fround(HEAPF32[$4_1 + 396 >> 2] + Math_fround(HEAPF32[$4_1 + 404 >> 2] * Math_fround(.5))), Math_fround(HEAPF32[$4_1 + 400 >> 2] + Math_fround(HEAPF32[$4_1 + 408 >> 2] * Math_fround(.5))), $28_1, 12);
               $10_1 = HEAPF32[$4_1 + 400 >> 2];
               $7_1 = Math_fround(Math_floor(Math_fround(Math_fround($10_1 + Math_fround(-2.0)) * Math_fround(.03125))));
               if (Math_fround(Math_abs($7_1)) < Math_fround(2147483648.0)) {
                $9_1 = ~~$7_1
               } else {
                $9_1 = -2147483648
               }
               $12_1 = HEAPF32[$4_1 + 396 >> 2];
               $7_1 = Math_fround(Math_floor(Math_fround(Math_fround($12_1 + Math_fround(2.0)) * Math_fround(.03125))));
               if (Math_fround(Math_abs($7_1)) < Math_fround(2147483648.0)) {
                $0_1 = ~~$7_1
               } else {
                $0_1 = -2147483648
               }
               $13_1 = HEAPF32[$4_1 + 408 >> 2];
               $7_1 = Math_fround($10_1 + $13_1);
               $16_1 = Math_fround(Math_floor(Math_fround(Math_fround($7_1 + Math_fround(2.0)) * Math_fround(.03125))));
               if (Math_fround(Math_abs($16_1)) < Math_fround(2147483648.0)) {
                $14_1 = ~~$16_1
               } else {
                $14_1 = -2147483648
               }
               $16_1 = HEAPF32[$4_1 + 404 >> 2];
               $19_1 = Math_fround($12_1 + $16_1);
               $20_1 = Math_fround(Math_floor(Math_fround(Math_fround($19_1 + Math_fround(-2.0)) * Math_fround(.03125))));
               if (Math_fround(Math_abs($20_1)) < Math_fround(2147483648.0)) {
                $6_1 = ~~$20_1
               } else {
                $6_1 = -2147483648
               }
               $1_1 = 0;
               block26 : {
                while (1) {
                 block25 : {
                  if ($1_1 & 1) {
                   break block25
                  }
                  if (($0_1 | 0) > ($6_1 | 0)) {
                   break block25
                  }
                  $15_1 = 0;
                  $1_1 = $22($4_1, $0_1, $14_1) & 255;
                  $17_1 = ($1_1 | 0) == 12 ? 1 : ($1_1 | 0) == 13 ? -1 : 0;
                  if ($17_1) {
                   break block26
                  }
                  $17_1 = $22($4_1, $0_1, $9_1);
                  $15_1 = 1;
                  $1_1 = ($0_1 | 0) >= ($6_1 | 0);
                  $0_1 = (($0_1 | 0) < ($6_1 | 0)) + $0_1 | 0;
                  $17_1 = $17_1 & 255;
                  $17_1 = ($17_1 | 0) == 12 ? 1 : ($17_1 | 0) == 13 ? -1 : 0;
                  if (!$17_1) {
                   continue
                  }
                  break block26;
                 }
                 break;
                };
                $19_1 = Math_fround(Math_floor(Math_fround(Math_fround($19_1 + Math_fround(2.0)) * Math_fround(.03125))));
                if (Math_fround(Math_abs($19_1)) < Math_fround(2147483648.0)) {
                 $9_1 = ~~$19_1
                } else {
                 $9_1 = -2147483648
                }
                $19_1 = Math_fround(Math_floor(Math_fround(Math_fround($12_1 + Math_fround(-2.0)) * Math_fround(.03125))));
                if (Math_fround(Math_abs($19_1)) < Math_fround(2147483648.0)) {
                 $14_1 = ~~$19_1
                } else {
                 $14_1 = -2147483648
                }
                $7_1 = Math_fround(Math_floor(Math_fround(Math_fround($7_1 + Math_fround(-2.0)) * Math_fround(.03125))));
                if (Math_fround(Math_abs($7_1)) < Math_fround(2147483648.0)) {
                 $6_1 = ~~$7_1
                } else {
                 $6_1 = -2147483648
                }
                $7_1 = Math_fround(Math_floor(Math_fround(Math_fround($10_1 + Math_fround(2.0)) * Math_fround(.03125))));
                if (Math_fround(Math_abs($7_1)) < Math_fround(2147483648.0)) {
                 $0_1 = ~~$7_1
                } else {
                 $0_1 = -2147483648
                }
                $1_1 = 0;
                while (1) {
                 if ($1_1 & 1) {
                  break block24
                 }
                 if (($0_1 | 0) > ($6_1 | 0)) {
                  break block24
                 }
                 $1_1 = $22($4_1, $14_1, $0_1) & 255;
                 $17_1 = ($1_1 | 0) == 12 ? 1 : ($1_1 | 0) == 13 ? -1 : 0;
                 if ($17_1) {
                  $15_1 = 2;
                  break block26;
                 }
                 $15_1 = $22($4_1, $9_1, $0_1);
                 $1_1 = ($0_1 | 0) >= ($6_1 | 0);
                 $0_1 = (($0_1 | 0) < ($6_1 | 0)) + $0_1 | 0;
                 $15_1 = $15_1 & 255;
                 $17_1 = ($15_1 | 0) == 12 ? 1 : ($15_1 | 0) == 13 ? -1 : 0;
                 if (!$17_1) {
                  continue
                 }
                 break;
                };
                $15_1 = 3;
               }
               if (HEAPU8[$4_1 + 508 | 0] != ($17_1 & 255)) {
                break block24
               }
               $7_1 = HEAPU8[$4_1 + 653 | 0] ? Math_fround(21.0) : Math_fround(18.0);
               block31 : {
                block28 : {
                 switch ($15_1 - 1 | 0) {
                 case 2:
                  HEAPF32[$4_1 + 412 >> 2] = $7_1 * Math_fround(-.699999988079071);
                  break block31;
                 default:
                  HEAPF32[$4_1 + 416 >> 2] = -$7_1;
                  break block31;
                 case 0:
                  HEAPF32[$4_1 + 416 >> 2] = $7_1 * Math_fround(.6000000238418579);
                  break block31;
                 case 1:
                  break block28;
                 };
                }
                HEAPF32[$4_1 + 412 >> 2] = $7_1 * Math_fround(.699999988079071);
               }
               HEAP8[$4_1 + 511 | 0] = 0;
               $13($4_1, 0, Math_fround($12_1 + Math_fround($16_1 * Math_fround(.5))), Math_fround($10_1 + Math_fround($13_1 * Math_fround(.5))), $28_1, 16);
               $0_1 = HEAP32[$5_1 + 16 >> 2];
               if (($0_1 | 0) == HEAP32[$5_1 + 8 >> 2]) {
                $14($5_1 + 8 | 0)
               }
               $1_1 = HEAP32[$5_1 + 12 >> 2] + Math_imul($0_1, 40) | 0;
               HEAP32[$1_1 + 8 >> 2] = 13;
               HEAP32[$1_1 + 4 >> 2] = 1051699;
               HEAP32[$1_1 >> 2] = 0;
               HEAP32[$5_1 + 16 >> 2] = $0_1 + 1;
               break block24;
              case 0:
               break block9;
              };
             }
             block32 : {
              block33 : {
               if (!($0_1 & 1)) {
                if (!($1_1 & 1)) {
                 break block32
                }
                if (HEAP32[$4_1 + 468 >> 2] > 0) {
                 break block32
                }
                $24($4_1, $5_1 + 8 | 0, $5_1 + 24 | 0);
                $0_1 = HEAPU8[$4_1 + 657 | 0] ? 9 : 15;
                break block33;
               }
               if (HEAP32[$4_1 + 468 >> 2] > 0) {
                break block32
               }
               $24($4_1, $5_1 + 8 | 0, $5_1 + 24 | 0);
               $0_1 = HEAPU8[$4_1 + 657 | 0] ? 7 : 11;
              }
              HEAP32[$4_1 + 468 >> 2] = $0_1;
             }
             if (!($15_1 & 1)) {
              break block24
             }
             block37 : {
              block34 : {
               block35 : {
                block36 : {
                 $0_1 = $92(1, 1);
                 if ($0_1) {
                  $9_1 = 1;
                  HEAP8[$0_1 | 0] = 1;
                  HEAP32[$5_1 + 52 >> 2] = 1;
                  HEAP32[$5_1 + 48 >> 2] = $0_1;
                  HEAP32[$5_1 + 44 >> 2] = 1;
                  if (HEAPU8[$4_1 + 650 | 0] == 1) {
                   $119($5_1 + 44 | 0);
                   $17_1 = 2;
                   HEAP8[HEAP32[$5_1 + 48 >> 2] + 1 | 0] = 2;
                   HEAP32[$5_1 + 52 >> 2] = 2;
                   if (!HEAPU8[$4_1 + 651 | 0]) {
                    break block34
                   }
                   $9_1 = 2;
                   if (HEAP32[$5_1 + 44 >> 2] != 2) {
                    break block35
                   }
                   break block36;
                  }
                  if (HEAPU8[$4_1 + 651 | 0]) {
                   break block36
                  }
                  $16($4_1, 1051564, 61, 160);
                  $0_1 = HEAP32[$5_1 + 16 >> 2];
                  if (($0_1 | 0) == HEAP32[$5_1 + 8 >> 2]) {
                   $14($5_1 + 8 | 0)
                  }
                  $1_1 = HEAP32[$5_1 + 12 >> 2] + Math_imul($0_1, 40) | 0;
                  HEAP32[$1_1 + 8 >> 2] = 4;
                  HEAP32[$1_1 + 4 >> 2] = 1051296;
                  HEAP32[$1_1 >> 2] = 0;
                  HEAP32[$5_1 + 16 >> 2] = $0_1 + 1;
                  break block37;
                 }
                 $120(1, 1);
                 wasm2js_trap();
                }
                $119($5_1 + 44 | 0);
               }
               HEAP8[HEAP32[$5_1 + 48 >> 2] + $9_1 | 0] = 3;
               $17_1 = $9_1 + 1 | 0;
               HEAP32[$5_1 + 52 >> 2] = $17_1;
              }
              $0_1 = 0;
              $1_1 = HEAP32[$5_1 + 48 >> 2];
              $6_1 = HEAPU8[$4_1 + 509 | 0];
              block38 : {
               while (1) {
                if (($6_1 | 0) != HEAPU8[$0_1 + $1_1 | 0]) {
                 $15_1 = 1;
                 $0_1 = $0_1 + 1 | 0;
                 if (($17_1 | 0) != ($0_1 | 0)) {
                  continue
                 }
                 break block38;
                }
                break;
               };
               $15_1 = $0_1 + 1 | 0;
              }
              $0_1 = HEAPU8[$1_1 + (($15_1 >>> 0) % ($17_1 >>> 0) | 0) | 0];
              HEAP8[$4_1 + 509 | 0] = $0_1;
              $7_1 = Math_fround(HEAPF32[$4_1 + 400 >> 2] + Math_fround(-10.0));
              $10_1 = Math_fround(HEAPF32[$4_1 + 396 >> 2] + Math_fround(HEAPF32[$4_1 + 404 >> 2] * Math_fround(.5)));
              block43 : {
               block42 : {
                switch ($0_1 - 1 | 0) {
                case 0:
                 $25($4_1, $10_1, $7_1, 1051531, 4, 14);
                 $0_1 = 14;
                 break block43;
                case 1:
                 $25($4_1, $10_1, $7_1, 1051535, 7, 7);
                 $0_1 = 7;
                 break block43;
                case 2:
                 $25($4_1, $10_1, $7_1, 1051542, 5, 15);
                 $0_1 = 15;
                 break block43;
                default:
                 break block42;
                };
               }
               $25($4_1, $10_1, $7_1, 1051542, 5, 0);
               $0_1 = 0;
              }
              $13($4_1, 4, Math_fround(HEAPF32[$4_1 + 396 >> 2] + Math_fround(HEAPF32[$4_1 + 404 >> 2] * Math_fround(.5))), Math_fround(HEAPF32[$4_1 + 400 >> 2] + Math_fround(HEAPF32[$4_1 + 408 >> 2] * Math_fround(.5))), $0_1, 10);
              HEAP32[$5_1 + 112 >> 2] = 4;
              HEAP32[$5_1 + 108 >> 2] = 1051560;
              HEAP32[$5_1 + 104 >> 2] = 1;
              HEAP32[$5_1 + 72 >> 2] = 13;
              HEAP32[$5_1 + 68 >> 2] = 1051547;
              HEAP32[$5_1 + 64 >> 2] = 0;
              HEAP32[$5_1 + 56 >> 2] = 0;
              HEAP32[$5_1 + 60 >> 2] = 2;
              $7($5_1 + 8 | 0, $5_1 + 56 | 0);
             }
             $10($5_1 + 44 | 0, 1, 1);
             break block24;
            }
            block45 : {
             block48 : {
              block46 : {
               block47 : {
                block44 : {
                 $0_1 = $22($4_1, $1_1, $6_1);
                 $9_1 = HEAPU8[$4_1 + 649 | 0];
                 $17_1 = $26($0_1, $9_1);
                 if (($17_1 | 0) == 2147483647) {
                  $0_1 = $0_1 & 255;
                  if (($0_1 | 0) != 2) {
                   break block44
                  }
                  break block45;
                 }
                 $9_1 = $1_1 + Math_imul($6_1, HEAP32[$4_1 + 524 >> 2]) | 0;
                 $14_1 = HEAP32[$4_1 + 128 >> 2];
                 if ($9_1 >>> 0 >= $14_1 >>> 0) {
                  break block46
                 }
                 $28_1 = $9_1 + HEAP32[$4_1 + 124 >> 2] | 0;
                 $14_1 = HEAPU8[$28_1 | 0] + 1 | 0;
                 $14_1 = $14_1 >>> 0 >= 255 ? 255 : $14_1;
                 HEAP8[$28_1 | 0] = $14_1;
                 $13($4_1, 5, $7_1, $10_1, $27($0_1), 5);
                 if ($14_1 >>> 0 >= $17_1 >>> 0) {
                  break block47
                 }
                 $0_1 = HEAP32[$5_1 + 16 >> 2];
                 if (($0_1 | 0) == HEAP32[$5_1 + 8 >> 2]) {
                  $14($5_1 + 8 | 0)
                 }
                 $1_1 = HEAP32[$5_1 + 12 >> 2] + Math_imul($0_1, 40) | 0;
                 HEAP32[$1_1 + 8 >> 2] = 5;
                 HEAP32[$1_1 + 4 >> 2] = 1051784;
                 HEAP32[$1_1 >> 2] = 0;
                 HEAP32[$5_1 + 16 >> 2] = $0_1 + 1;
                 break block14;
                }
                if (($0_1 | 0) == 24) {
                 break block45
                }
                break block14;
               }
               $14_1 = HEAP32[$4_1 + 128 >> 2];
               if ($14_1 >>> 0 <= $9_1 >>> 0) {
                break block48
               }
               HEAP8[$9_1 + HEAP32[$4_1 + 124 >> 2] | 0] = 0;
               if (($0_1 & 255) == 21) {
                $23($4_1, $5_1 + 8 | 0, $1_1, $6_1);
                break block14;
               }
               $28($4_1, $1_1, $6_1, 0);
               $29($4_1, $1_1, $6_1, 0);
               if (($0_1 - 5 & 255) >>> 0 <= 1) {
                $0_1 = ($0_1 & 255) == 6;
                HEAP32[$4_1 + 568 >> 2] = HEAP32[$4_1 + 568 >> 2] + ($0_1 ? 3 : 1);
                HEAP32[$4_1 + 572 >> 2] = HEAP32[$4_1 + 572 >> 2] + ($0_1 ? 150 : 80);
                $25($4_1, $7_1, $12_1, $0_1 ? 1051808 : 1051814, 6, 2);
                $13($4_1, 1, $7_1, $10_1, $0_1 ? 11 : 2, 8);
                $0_1 = HEAP32[$5_1 + 16 >> 2];
                if (($0_1 | 0) == HEAP32[$5_1 + 8 >> 2]) {
                 $14($5_1 + 8 | 0)
                }
                $1_1 = HEAP32[$5_1 + 12 >> 2] + Math_imul($0_1, 40) | 0;
                HEAP32[$1_1 + 8 >> 2] = 3;
                HEAP32[$1_1 + 4 >> 2] = 1051820;
                HEAP32[$1_1 >> 2] = 0;
                HEAP32[$5_1 + 16 >> 2] = $0_1 + 1;
               }
               HEAP32[$5_1 + 112 >> 2] = 5;
               HEAP32[$5_1 + 108 >> 2] = 1051168;
               HEAP32[$5_1 + 104 >> 2] = 1;
               HEAP32[$5_1 + 72 >> 2] = 11;
               HEAP32[$5_1 + 68 >> 2] = 1051823;
               HEAP32[$5_1 + 64 >> 2] = 0;
               HEAP32[$5_1 + 56 >> 2] = 0;
               HEAP32[$5_1 + 60 >> 2] = 2;
               $7($5_1 + 8 | 0, $5_1 + 56 | 0);
               $7_1 = HEAPF32[$4_1 + 592 >> 2];
               $7_1 = $7_1 != $7_1 ? Math_fround(1.5) : $7_1;
               HEAPF32[$4_1 + 592 >> 2] = $7_1 > Math_fround(1.5) ? $7_1 : Math_fround(1.5);
               break block14;
              }
              $135($9_1, $14_1, 1051768);
              wasm2js_trap();
             }
             $135($9_1, $14_1, 1051792);
             wasm2js_trap();
            }
            if ($9_1) {
             break block14
            }
            if (HEAPU8[$4_1 + 88 | 0] & 3) {
             break block14
            }
            $25($4_1, $7_1, $12_1, 1051748, 20, 10);
            $0_1 = HEAP32[$5_1 + 16 >> 2];
            if (($0_1 | 0) == HEAP32[$5_1 + 8 >> 2]) {
             $14($5_1 + 8 | 0)
            }
            $1_1 = HEAP32[$5_1 + 12 >> 2] + Math_imul($0_1, 40) | 0;
            HEAP32[$1_1 + 8 >> 2] = 4;
            HEAP32[$1_1 + 4 >> 2] = 1051296;
            HEAP32[$1_1 >> 2] = 0;
            HEAP32[$5_1 + 16 >> 2] = $0_1 + 1;
           }
           HEAP32[$4_1 + 468 >> 2] = 8;
          }
          if (!($15_1 & 1)) {
           break block24
          }
          if (HEAP32[$4_1 + 460 >> 2] > 0) {
           $7_1 = Math_fround(Math_floor(Math_fround(Math_fround(Math_fround(HEAPF32[$4_1 + 400 >> 2] + HEAPF32[$4_1 + 408 >> 2]) + Math_fround(-2.0)) * Math_fround(.03125))));
           if (Math_fround(Math_abs($7_1)) < Math_fround(2147483648.0)) {
            $1_1 = ~~$7_1
           } else {
            $1_1 = -2147483648
           }
           $14_1 = $1_1 - (($1_1 | 0) > 0 ? 1 : $1_1) | 0;
           $7_1 = Math_fround(Math_floor(Math_fround(Math_fround(HEAPF32[$4_1 + 396 >> 2] + Math_fround(HEAPF32[$4_1 + 404 >> 2] * Math_fround(.5))) * Math_fround(.03125))));
           if (Math_fround(Math_abs($7_1)) < Math_fround(2147483648.0)) {
            $6_1 = ~~$7_1
           } else {
            $6_1 = -2147483648
           }
           $9_1 = 0;
           $0_1 = $1_1;
           while (1) {
            block50 : {
             block49 : {
              if (($9_1 | 0) != ($14_1 | 0)) {
               if (!($22($4_1, $6_1, $0_1) & 255)) {
                break block49
               }
              } else {
               $9_1 = $14_1
              }
              if (($9_1 | 0) > 0) {
               break block50
              }
              break block24;
             }
             $28($4_1, $6_1, $0_1, 8);
             $0_1 = $0_1 - 1 | 0;
             $9_1 = $9_1 + 1 | 0;
             if (($9_1 | 0) != 16) {
              continue
             }
            }
            break;
           };
           HEAP8[$4_1 + 513 | 0] = 1;
           HEAP32[$4_1 + 460 >> 2] = HEAP32[$4_1 + 460 >> 2] - 1;
           $13($4_1, 1, Math_fround(Math_fround(Math_fround($6_1 | 0) * Math_fround(32.0)) + Math_fround(16.0)), Math_fround(Math_fround($1_1 | 0) * Math_fround(32.0)), 6, 14);
           HEAP32[$5_1 + 112 >> 2] = 6;
           HEAP32[$5_1 + 108 >> 2] = 1050942;
           HEAP32[$5_1 + 104 >> 2] = 1;
           HEAP32[$5_1 + 72 >> 2] = 4;
           HEAP32[$5_1 + 68 >> 2] = 1051448;
           HEAP32[$5_1 + 64 >> 2] = 0;
           HEAP32[$5_1 + 56 >> 2] = 0;
           HEAP32[$5_1 + 60 >> 2] = 2;
           $7($5_1 + 8 | 0, $5_1 + 56 | 0);
           break block24;
          }
          $16($4_1, 1051452, 68, 150);
          $0_1 = HEAP32[$5_1 + 16 >> 2];
          if (($0_1 | 0) == HEAP32[$5_1 + 8 >> 2]) {
           $14($5_1 + 8 | 0)
          }
          $1_1 = HEAP32[$5_1 + 12 >> 2] + Math_imul($0_1, 40) | 0;
          HEAP32[$1_1 + 8 >> 2] = 11;
          HEAP32[$1_1 + 4 >> 2] = 1051520;
          HEAP32[$1_1 >> 2] = 0;
          HEAP32[$5_1 + 16 >> 2] = $0_1 + 1;
         }
         block63 : {
          block64 : {
           block53 : {
            block51 : {
             block52 : {
              $6_1 = HEAP32[$4_1 + 260 >> 2];
              if ($6_1) {
               $17_1 = Math_imul($6_1, 52);
               $14_1 = HEAP32[$4_1 + 256 >> 2];
               $0_1 = $14_1 + 40 | 0;
               $10_1 = Math_fround(HEAPF32[$4_1 + 400 >> 2] + HEAPF32[$4_1 + 408 >> 2]);
               $12_1 = Math_fround(HEAPF32[$4_1 + 396 >> 2] + Math_fround(HEAPF32[$4_1 + 404 >> 2] * Math_fround(.5)));
               $9_1 = 0;
               $20_1 = Math_fround(3402823466385288598117041.0e14);
               $1_1 = -1;
               while (1) {
                $7_1 = Math_fround(Math_abs(Math_fround($12_1 - HEAPF32[$0_1 - 4 >> 2])));
                if ($7_1 < Math_fround(52.0)) {
                 $15_1 = Math_fround(Math_abs(Math_fround($10_1 - HEAPF32[$0_1 >> 2]))) < Math_fround(40.0) & $7_1 < $20_1;
                 $1_1 = $15_1 ? $9_1 : $1_1;
                 $20_1 = $15_1 ? $7_1 : $20_1;
                }
                $9_1 = $9_1 + 1 | 0;
                $0_1 = $0_1 + 52 | 0;
                $17_1 = $17_1 - 52 | 0;
                if ($17_1) {
                 continue
                }
                break;
               };
               if (HEAP32[$4_1 + 636 >> 2] != ($1_1 | 0)) {
                HEAP32[$4_1 + 636 >> 2] = $1_1;
                if (($1_1 | 0) < 0) {
                 break block51
                }
                $0_1 = HEAP32[$5_1 + 16 >> 2];
                if (($0_1 | 0) == HEAP32[$5_1 + 8 >> 2]) {
                 $14($5_1 + 8 | 0)
                }
                $9_1 = HEAP32[$5_1 + 12 >> 2] + Math_imul($0_1, 40) | 0;
                HEAP32[$9_1 + 8 >> 2] = 4;
                HEAP32[$9_1 + 4 >> 2] = 1052161;
                HEAP32[$9_1 >> 2] = 0;
                HEAP32[$5_1 + 16 >> 2] = $0_1 + 1;
                break block52;
               }
               if (($1_1 | 0) >= 0) {
                break block52
               }
               break block51;
              }
              if (HEAP32[$4_1 + 636 >> 2] == -1) {
               break block51
              }
              HEAP32[$4_1 + 636 >> 2] = -1;
              break block51;
             }
             if (!$29_1) {
              break block51
             }
             if ($34_1 & 1) {
              break block51
             }
             if (HEAP8[$4_1 + 513 | 0] & 1) {
              break block51
             }
             if ($1_1 >>> 0 >= $6_1 >>> 0) {
              break block53
             }
             $1_1 = $14_1 + Math_imul($1_1, 52) | 0;
             if (HEAPU8[$1_1 + 48 | 0] == 2) {
              block54 : {
               $0_1 = HEAP32[$1_1 + 20 >> 2];
               if ($0_1) {
                $9_1 = $0_1 << 3;
                $0_1 = HEAP32[$1_1 + 16 >> 2];
                while (1) {
                 if (HEAPU8[$0_1 + 5 | 0] != 1) {
                  break block54
                 }
                 $0_1 = $0_1 + 8 | 0;
                 $9_1 = $9_1 - 8 | 0;
                 if ($9_1) {
                  continue
                 }
                 break;
                };
               }
               $25($4_1, HEAPF32[$1_1 + 36 >> 2], Math_fround(HEAPF32[$1_1 + 40 >> 2] + Math_fround(-60.0)), 1053215, 10, 10);
               $0_1 = HEAP32[$5_1 + 16 >> 2];
               if (($0_1 | 0) == HEAP32[$5_1 + 8 >> 2]) {
                $14($5_1 + 8 | 0)
               }
               $1_1 = HEAP32[$5_1 + 12 >> 2] + Math_imul($0_1, 40) | 0;
               HEAP32[$1_1 + 8 >> 2] = 11;
               HEAP32[$1_1 + 4 >> 2] = 1051520;
               HEAP32[$1_1 >> 2] = 0;
               HEAP32[$5_1 + 16 >> 2] = $0_1 + 1;
               break block51;
              }
              $7_1 = HEAPF32[$1_1 + 40 >> 2];
              $10_1 = HEAPF32[$1_1 + 36 >> 2];
              block62 : {
               block60 : {
                block59 : {
                 block58 : {
                  block57 : {
                   block56 : {
                    block55 : {
                     block61 : {
                      $1_1 = HEAP32[$4_1 + 568 >> 2];
                      $6_1 = HEAP32[$0_1 >> 2];
                      if (($1_1 | 0) >= ($6_1 | 0)) {
                       HEAP32[$4_1 + 568 >> 2] = $1_1 - $6_1;
                       HEAP8[$0_1 + 5 | 0] = 1;
                       switch (HEAPU8[$0_1 + 4 | 0] - 1 | 0) {
                       case 0:
                        break block55;
                       case 1:
                        break block56;
                       case 2:
                        break block57;
                       case 3:
                        break block58;
                       case 4:
                        break block59;
                       case 5:
                        break block60;
                       default:
                        break block61;
                       };
                      }
                      HEAP32[$5_1 + 24 >> 2] = $6_1 - $1_1;
                      HEAP32[$5_1 + 48 >> 2] = 2;
                      HEAP32[$5_1 + 44 >> 2] = $5_1 + 24;
                      $0_1 = $5_1 + 56 | 0;
                      $121($0_1, 1049107, $5_1 + 44 | 0);
                      $25($4_1, $10_1, Math_fround($7_1 + Math_fround(-60.0)), HEAP32[$5_1 + 60 >> 2], HEAP32[$5_1 + 64 >> 2], 3);
                      $10($0_1, 1, 1);
                      HEAP32[$5_1 + 112 >> 2] = 7;
                      HEAP32[$5_1 + 108 >> 2] = 1052486;
                      HEAP32[$5_1 + 104 >> 2] = 1;
                      HEAP32[$5_1 + 72 >> 2] = 11;
                      HEAP32[$5_1 + 68 >> 2] = 1051520;
                      HEAP32[$5_1 + 64 >> 2] = 0;
                      HEAP32[$5_1 + 56 >> 2] = 0;
                      HEAP32[$5_1 + 60 >> 2] = 2;
                      $7($5_1 + 8 | 0, $0_1);
                      break block51;
                     }
                     $0_1 = HEAP32[$4_1 + 440 >> 2] + 1 | 0;
                     $0_1 = ($0_1 | 0) >= 12 ? 12 : $0_1;
                     HEAP32[$4_1 + 436 >> 2] = $0_1;
                     HEAP32[$4_1 + 440 >> 2] = $0_1;
                     $9_1 = 1052233;
                     $0_1 = 42;
                     break block62;
                    }
                    HEAP8[$4_1 + 654 | 0] = 1;
                    $9_1 = 1052940;
                    $0_1 = 57;
                    break block62;
                   }
                   HEAP8[$4_1 + 655 | 0] = 1;
                   $9_1 = 1052997;
                   $0_1 = 42;
                   break block62;
                  }
                  HEAP8[$4_1 + 656 | 0] = 1;
                  $9_1 = 1053039;
                  $0_1 = 39;
                  break block62;
                 }
                 HEAP32[$4_1 + 460 >> 2] = 15;
                 HEAP32[$4_1 + 464 >> 2] = 15;
                 $9_1 = 1053078;
                 $0_1 = 45;
                 break block62;
                }
                HEAP8[$4_1 + 657 | 0] = 1;
                $9_1 = 1053123;
                $0_1 = 38;
                break block62;
               }
               HEAP8[$4_1 + 658 | 0] = 1;
               $9_1 = 1053161;
               $0_1 = 41;
              }
              HEAP32[$4_1 + 572 >> 2] = HEAP32[$4_1 + 572 >> 2] + 500;
              $16($4_1, $9_1, $0_1, 260);
              $13($4_1, 1, Math_fround(HEAPF32[$4_1 + 396 >> 2] + Math_fround(HEAPF32[$4_1 + 404 >> 2] * Math_fround(.5))), Math_fround(HEAPF32[$4_1 + 400 >> 2] + Math_fround(HEAPF32[$4_1 + 408 >> 2] * Math_fround(.5))), 2, 20);
              $25($4_1, $10_1, Math_fround($7_1 + Math_fround(-60.0)), 1053202, 10, 2);
              HEAP32[$5_1 + 112 >> 2] = 7;
              HEAP32[$5_1 + 108 >> 2] = 1050959;
              HEAP32[$5_1 + 104 >> 2] = 1;
              HEAP32[$5_1 + 72 >> 2] = 3;
              HEAP32[$5_1 + 68 >> 2] = 1053212;
              HEAP32[$5_1 + 64 >> 2] = 0;
              HEAP32[$5_1 + 56 >> 2] = 0;
              HEAP32[$5_1 + 60 >> 2] = 2;
              $7($5_1 + 8 | 0, $5_1 + 56 | 0);
              break block51;
             }
             $0_1 = HEAP32[$1_1 + 8 >> 2];
             HEAP32[$1_1 + 44 >> 2] = (HEAP32[$1_1 + 44 >> 2] + 1 >>> 0) % (($0_1 >>> 0 <= 1 ? 1 : $0_1) >>> 0);
             HEAP32[$5_1 + 112 >> 2] = 4;
             HEAP32[$5_1 + 108 >> 2] = 1051560;
             HEAP32[$5_1 + 104 >> 2] = 1;
             HEAP32[$5_1 + 72 >> 2] = 4;
             HEAP32[$5_1 + 68 >> 2] = 1052161;
             HEAP32[$5_1 + 64 >> 2] = 0;
             HEAP32[$5_1 + 56 >> 2] = 0;
             HEAP32[$5_1 + 60 >> 2] = 2;
             $7($5_1 + 8 | 0, $5_1 + 56 | 0);
            }
            $7_1 = Math_fround(Math_floor(Math_fround(Math_fround(HEAPF32[$4_1 + 396 >> 2] + Math_fround(HEAPF32[$4_1 + 404 >> 2] * Math_fround(.5))) * Math_fround(.03125))));
            if (Math_fround(Math_abs($7_1)) < Math_fround(2147483648.0)) {
             $0_1 = ~~$7_1
            } else {
             $0_1 = -2147483648
            }
            $7_1 = HEAPF32[$4_1 + 400 >> 2];
            $10_1 = Math_fround(Math_floor(Math_fround(Math_fround($7_1 + Math_fround(HEAPF32[$4_1 + 408 >> 2] * Math_fround(.5))) * Math_fround(.03125))));
            if (Math_fround(Math_abs($10_1)) < Math_fround(2147483648.0)) {
             $1_1 = ~~$10_1
            } else {
             $1_1 = -2147483648
            }
            $6_1 = $22($4_1, $0_1, $1_1);
            $7_1 = Math_fround(Math_floor(Math_fround(Math_fround($7_1 + Math_fround(4.0)) * Math_fround(.03125))));
            if (Math_fround(Math_abs($7_1)) < Math_fround(2147483648.0)) {
             $1_1 = ~~$7_1
            } else {
             $1_1 = -2147483648
            }
            $9_1 = $22($4_1, $0_1, $1_1);
            $34_1 = $6_1 & 239;
            if (($34_1 | 0) != 11) {
             HEAP8[$4_1 + 514 | 0] = 0;
             break block63;
            }
            if (HEAPU8[$4_1 + 514 | 0]) {
             break block64
            }
            if (!(HEAPF32[$4_1 + 416 >> 2] > Math_fround(3.0))) {
             break block64
            }
            $13($4_1, 3, Math_fround(HEAPF32[$4_1 + 396 >> 2] + Math_fround(HEAPF32[$4_1 + 404 >> 2] * Math_fround(.5))), Math_fround(HEAPF32[$4_1 + 400 >> 2] + HEAPF32[$4_1 + 408 >> 2]), 5, 12);
            $0_1 = HEAP32[$5_1 + 16 >> 2];
            if (($0_1 | 0) == HEAP32[$5_1 + 8 >> 2]) {
             $14($5_1 + 8 | 0)
            }
            $1_1 = HEAP32[$5_1 + 12 >> 2] + Math_imul($0_1, 40) | 0;
            HEAP32[$1_1 + 8 >> 2] = 6;
            HEAP32[$1_1 + 4 >> 2] = 1051204;
            HEAP32[$1_1 >> 2] = 0;
            HEAP32[$5_1 + 16 >> 2] = $0_1 + 1;
            break block64;
           }
           $135($1_1, $6_1, 1052168);
           wasm2js_trap();
          }
          HEAP8[$4_1 + 516 | 0] = 0;
          HEAP8[$4_1 + 514 | 0] = 1;
         }
         $28_1 = $9_1 & 239;
         $7_1 = HEAPF32[$4_1 + 400 >> 2];
         $10_1 = Math_fround(Math_floor(Math_fround(Math_fround($7_1 + Math_fround(4.0)) * Math_fround(.03125))));
         if (Math_fround(Math_abs($10_1)) < Math_fround(2147483648.0)) {
          $1_1 = ~~$10_1
         } else {
          $1_1 = -2147483648
         }
         $7_1 = Math_fround(Math_floor(Math_fround(Math_fround(Math_fround($7_1 + HEAPF32[$4_1 + 408 >> 2]) + Math_fround(-4.0)) * Math_fround(.03125))));
         if (Math_fround(Math_abs($7_1)) < Math_fround(2147483648.0)) {
          $9_1 = ~~$7_1
         } else {
          $9_1 = -2147483648
         }
         block68 : {
          block65 : {
           if (($1_1 | 0) > ($9_1 | 0)) {
            $0_1 = 0;
            break block65;
           }
           $7_1 = HEAPF32[$4_1 + 396 >> 2];
           $10_1 = Math_fround(Math_floor(Math_fround(Math_fround($7_1 + Math_fround(5.0)) * Math_fround(.03125))));
           if (Math_fround(Math_abs($10_1)) < Math_fround(2147483648.0)) {
            $6_1 = ~~$10_1
           } else {
            $6_1 = -2147483648
           }
           $7_1 = Math_fround(Math_floor(Math_fround(Math_fround(Math_fround($7_1 + HEAPF32[$4_1 + 404 >> 2]) + Math_fround(-5.0)) * Math_fround(.03125))));
           if (Math_fround(Math_abs($7_1)) < Math_fround(2147483648.0)) {
            $14_1 = ~~$7_1
           } else {
            $14_1 = -2147483648
           }
           while (1) {
            $15_1 = $1_1;
            $1_1 = $1_1 + (($1_1 | 0) < ($9_1 | 0)) | 0;
            $17_1 = 0;
            $0_1 = $6_1;
            block66 : {
             while (1) {
              if ($17_1 & 1) {
               break block66
              }
              if (($0_1 | 0) > ($14_1 | 0)) {
               break block66
              }
              $38_1 = $22($4_1, $0_1, $15_1);
              $17_1 = ($0_1 | 0) >= ($14_1 | 0);
              $0_1 = (($0_1 | 0) < ($14_1 | 0)) + $0_1 | 0;
              if (($38_1 & 255) != 8) {
               continue
              }
              break;
             };
             block69 : {
              block67 : {
               if (!$29_1) {
                if ($24_1 & 1) {
                 break block67
                }
                break block68;
               }
               if (HEAPU8[$4_1 + 513 | 0]) {
                break block68
               }
               break block69;
              }
              if (HEAPU8[$4_1 + 511 | 0]) {
               break block68
              }
              if (HEAP8[$4_1 + 513 | 0] & 1) {
               break block68
              }
             }
             if (HEAPU8[$4_1 + 516 | 0]) {
              break block68
             }
             if (HEAP32[$4_1 + 480 >> 2]) {
              break block68
             }
             $0_1 = 1;
             break block65;
            }
            $0_1 = 0;
            if (($9_1 | 0) <= ($15_1 | 0)) {
             break block65
            }
            if (($1_1 | 0) <= ($9_1 | 0)) {
             continue
            }
            break;
           };
          }
          HEAP8[$4_1 + 513 | 0] = $0_1;
         }
         $0_1 = ($11_1 & 255) << 24 | $8_1 >>> 8;
         $1_1 = HEAP32[$4_1 + 448 >> 2];
         block70 : {
          if (($28_1 | 0) != 11) {
           $6_1 = HEAP32[$4_1 + 452 >> 2];
           $1_1 = $1_1 + 14 | 0;
           HEAP32[$4_1 + 448 >> 2] = ($1_1 | 0) > ($6_1 | 0) ? $6_1 : $1_1;
           break block70;
          }
          $6_1 = $1_1 - 1 | 0;
          $1_1 = ($6_1 | 0) > 0;
          HEAP32[$4_1 + 448 >> 2] = $1_1 ? $6_1 : 0;
          if ($1_1) {
           break block70
          }
          if (__wasm_i64_urem(HEAP32[$4_1 + 88 >> 2], HEAP32[$4_1 + 92 >> 2], 80) | i64toi32_i32$HIGH_BITS) {
           break block70
          }
          HEAP32[$4_1 + 444 >> 2] = 0;
          $12($4_1, $5_1 + 8 | 0, Math_fround(HEAPF32[$4_1 + 396 >> 2] + Math_fround(HEAPF32[$4_1 + 404 >> 2] * Math_fround(.5))));
          $16($4_1, 1051210, 60, 140);
         }
         $1_1 = $0_1;
         $11_1 = $0_1 & 255;
         $0_1 = HEAP32[$4_1 + 224 >> 2];
         block71 : {
          if (!$0_1) {
           $20_1 = Math_fround(0.0);
           $6_1 = $8_1;
           break block71;
          }
          $8_1 = Math_imul($0_1, 24);
          $14_1 = HEAP32[$4_1 + 220 >> 2];
          $12_1 = HEAPF32[$4_1 + 400 >> 2];
          $13_1 = Math_fround($12_1 + HEAPF32[$4_1 + 408 >> 2]);
          $16_1 = HEAPF32[$4_1 + 396 >> 2];
          $19_1 = Math_fround($16_1 + HEAPF32[$4_1 + 404 >> 2]);
          $15_1 = HEAP32[$4_1 + 448 >> 2];
          $9_1 = HEAP32[$4_1 + 452 >> 2];
          $20_1 = Math_fround(0.0);
          $0_1 = 0;
          while (1) {
           $6_1 = $0_1 + $14_1 | 0;
           $7_1 = HEAPF32[$6_1 >> 2];
           block72 : {
            if (!($7_1 < $19_1)) {
             break block72
            }
            if (!($16_1 < Math_fround($7_1 + HEAPF32[$6_1 + 8 >> 2]))) {
             break block72
            }
            $7_1 = HEAPF32[$6_1 + 4 >> 2];
            if (!($7_1 < $13_1)) {
             break block72
            }
            if (!($12_1 < Math_fround($7_1 + HEAPF32[$6_1 + 12 >> 2]))) {
             break block72
            }
            if (!HEAPU8[$6_1 + 20 | 0]) {
             $7_1 = HEAPF32[$6_1 + 16 >> 2];
             $10_1 = $20_1 != $20_1 ? $7_1 : $20_1;
             $7_1 = $7_1 != $7_1 ? $10_1 : $7_1;
             $20_1 = $7_1 < $10_1 ? $10_1 : $7_1;
             break block72;
            }
            $15_1 = $15_1 + 16 | 0;
            $15_1 = ($9_1 | 0) < ($15_1 | 0) ? $9_1 : $15_1;
            HEAP32[$4_1 + 448 >> 2] = $15_1;
            $7_1 = Math_fround(HEAPF32[$6_1 + 16 >> 2] * Math_fround(.5));
            $10_1 = $20_1 != $20_1 ? $7_1 : $20_1;
            $7_1 = $7_1 != $7_1 ? $10_1 : $7_1;
            $20_1 = $7_1 < $10_1 ? $10_1 : $7_1;
           }
           $0_1 = $0_1 + 24 | 0;
           if (($8_1 | 0) != ($0_1 | 0)) {
            continue
           }
           break;
          };
          $6_1 = HEAPU8[$21_1 | 0];
         }
         $0_1 = $6_1 & 255;
         $7_1 = Math_fround($11_1 - $0_1 | 0);
         block73 : {
          if (($0_1 | 0) == ($11_1 | 0)) {
           break block73
          }
          if (HEAPU8[$4_1 + 510 | 0]) {
           break block73
          }
          if (HEAP32[$4_1 + 480 >> 2]) {
           break block73
          }
          HEAPF32[$4_1 + 420 >> 2] = $7_1;
         }
         $11_1 = $32_1 ^ 1;
         block74 : {
          if (HEAPU8[$4_1 + 511 | 0]) {
           $10_1 = HEAPF32[$4_1 + 404 >> 2];
           $12_1 = HEAPF32[$4_1 + 396 >> 2];
           $13_1 = Math_fround(Math_floor(Math_fround(Math_fround($12_1 + Math_fround(2.0)) * Math_fround(.03125))));
           if (Math_fround(Math_abs($13_1)) < Math_fround(2147483648.0)) {
            $9_1 = ~~$13_1
           } else {
            $9_1 = -2147483648
           }
           $13_1 = Math_fround(Math_floor(Math_fround(Math_fround(Math_fround(HEAPF32[$4_1 + 400 >> 2] + HEAPF32[$4_1 + 408 >> 2]) + Math_fround(1.0)) * Math_fround(.03125))));
           if (Math_fround(Math_abs($13_1)) < Math_fround(2147483648.0)) {
            $0_1 = ~~$13_1
           } else {
            $0_1 = -2147483648
           }
           $9_1 = $30($4_1, $9_1, $0_1);
           if ($9_1 & 255) {
            $0_1 = $9_1
           } else {
            $10_1 = Math_fround(Math_floor(Math_fround(Math_fround(Math_fround($12_1 + $10_1) + Math_fround(-2.0)) * Math_fround(.03125))));
            if (Math_fround(Math_abs($10_1)) < Math_fround(2147483648.0)) {
             $9_1 = ~~$10_1
            } else {
             $9_1 = -2147483648
            }
            $0_1 = $30($4_1, $9_1, $0_1);
           }
           $12_1 = Math_fround(9.600000381469727);
           if (($0_1 & 255) == 2) {
            break block74
           }
          }
          $12_1 = $33_1 & 1 ? Math_fround(5.400000095367432) : Math_fround(3.4000000953674316);
         }
         $8_1 = $11_1 & $23_1;
         block116 : {
          block98 : {
           block99 : {
            block108 : {
             block78 : {
              block76 : {
               block75 : {
                if (!HEAPU8[$4_1 + 513 | 0]) {
                 $0_1 = HEAPU8[$4_1 + 510 | 0];
                 if ($0_1) {
                  break block75
                 }
                 if (HEAP32[$4_1 + 480 >> 2] > 0) {
                  break block76
                 }
                 $10_1 = HEAPF32[$4_1 + 412 >> 2];
                 $13_1 = Math_fround((($34_1 | 0) == 11 ? ($33_1 & 1 ? Math_fround(3.799999952316284) : Math_fround(2.799999952316284)) : $12_1) * $7_1);
                 $40_1 = HEAPU8[$4_1 + 511 | 0];
                 $7_1 = $40_1 ? Math_fround(.41999998688697815) : Math_fround(.2800000011920929);
                 block77 : {
                  if (Math_fround(Math_abs(Math_fround($10_1 - $13_1))) <= $7_1) {
                   break block77
                  }
                  if (!($10_1 < $13_1)) {
                   $13_1 = Math_fround($10_1 - $7_1);
                   break block77;
                  }
                  $13_1 = Math_fround($10_1 + $7_1);
                 }
                 HEAPF32[$4_1 + 412 >> 2] = $13_1;
                 $41_1 = HEAPU8[$4_1 + 669 | 0];
                 if (($41_1 | 0) != 2) {
                  $12_1 = HEAPF32[$4_1 + 416 >> 2];
                  break block78;
                 }
                 $7_1 = Math_fround(0.0);
                 $12_1 = Math_fround(0.0);
                 $42_1 = Math_fround(Math_fround(HEAPF32[$4_1 + 400 >> 2] + Math_fround(HEAPF32[$4_1 + 408 >> 2] * Math_fround(.5))) * Math_fround(.03125));
                 $10_1 = Math_fround(Math_floor($42_1));
                 if (Math_fround(Math_abs($10_1)) < Math_fround(2147483648.0)) {
                  $1_1 = ~~$10_1
                 } else {
                  $1_1 = -2147483648
                 }
                 $28_1 = HEAPU8[$4_1 + 653 | 0];
                 $0_1 = $28_1 ? 8 : 6;
                 $6_1 = $1_1 - $0_1 | 0;
                 $17_1 = ($6_1 | 0) > 0 ? $6_1 : 0;
                 $6_1 = HEAP32[$4_1 + 528 >> 2] - 1 | 0;
                 $1_1 = $0_1 + $1_1 | 0;
                 $24_1 = ($1_1 | 0) > ($6_1 | 0) ? $6_1 : $1_1;
                 block79 : {
                  if (($17_1 | 0) > ($24_1 | 0)) {
                   break block79
                  }
                  $43_1 = HEAP32[$4_1 + 524 >> 2];
                  $6_1 = $43_1 - 1 | 0;
                  $44_1 = Math_fround(Math_fround(HEAPF32[$4_1 + 396 >> 2] + Math_fround(HEAPF32[$4_1 + 404 >> 2] * Math_fround(.5))) * Math_fround(.03125));
                  $10_1 = Math_fround(Math_floor($44_1));
                  if (Math_fround(Math_abs($10_1)) < Math_fround(2147483648.0)) {
                   $1_1 = ~~$10_1
                  } else {
                   $1_1 = -2147483648
                  }
                  $9_1 = $1_1 + $0_1 | 0;
                  $14_1 = ($6_1 | 0) < ($9_1 | 0) ? $6_1 : $9_1;
                  $1_1 = $1_1 - $0_1 | 0;
                  $11_1 = ($1_1 | 0) > 0 ? $1_1 : 0;
                  $16_1 = $28_1 ? Math_fround(.7975000143051147) : Math_fround(.550000011920929);
                  $49_1 = Math_fround($0_1 >>> 0);
                  $50_1 = HEAP32[$4_1 + 100 >> 2];
                  $38_1 = HEAP32[$4_1 + 104 >> 2];
                  $51_1 = HEAPU8[$4_1 + 508 | 0];
                  while (1) {
                   block80 : {
                    if (($11_1 | 0) > ($14_1 | 0)) {
                     break block80
                    }
                    $52_1 = Math_imul($17_1, $43_1);
                    $36_1 = Math_fround(Math_fround(Math_fround($17_1 >>> 0) + Math_fround(.5)) - $42_1);
                    $0_1 = $11_1;
                    while (1) {
                     $6_1 = $0_1 + $52_1 | 0;
                     if ($6_1 >>> 0 < $38_1 >>> 0) {
                      $1_1 = (($0_1 | 0) < ($14_1 | 0)) + $0_1 | 0;
                      block82 : {
                       $6_1 = HEAPU8[$6_1 + $50_1 | 0];
                       $6_1 = ($6_1 | 0) == 12 ? 1 : ($6_1 | 0) == 13 ? -1 : 0;
                       block81 : {
                        if (!$6_1) {
                         break block81
                        }
                        $45_1 = Math_fround(Math_fround(Math_fround($0_1 >>> 0) + Math_fround(.5)) - $44_1);
                        $26_1 = $154($45_1, $36_1);
                        if ($26_1 > $49_1) {
                         break block81
                        }
                        if (!($26_1 < Math_fround(.009999999776482582))) {
                         break block82
                        }
                       }
                       if (($0_1 | 0) >= ($14_1 | 0)) {
                        break block80
                       }
                       $0_1 = $1_1;
                       if (($14_1 | 0) < ($0_1 | 0)) {
                        break block80
                       }
                       continue;
                      }
                      $53_1 = $7_1;
                      $46_1 = ($6_1 & 255) == ($51_1 | 0) ? Math_fround(-.30000001192092896) : Math_fround(1.0);
                      $54_1 = Math_fround($36_1 / $26_1);
                      $15_1 = 0;
                      $7_1 = Math_fround(1.0);
                      block84 : {
                       block90 : {
                        block92 : {
                         $10_1 = $26_1 != $26_1 ? Math_fround(1.0) : $26_1;
                         $22_1 = $10_1 > Math_fround(1.0) ? $10_1 : Math_fround(1.0);
                         $9_1 = (wasm2js_scratch_store_f32($22_1), wasm2js_scratch_load_i32(2));
                         block83 : {
                          if (($9_1 | 0) == 1065353216) {
                           break block83
                          }
                          $7_1 = Math_fround(Math_abs($22_1));
                          $6_1 = (wasm2js_scratch_store_f32($7_1), wasm2js_scratch_load_i32(2));
                          $10_1 = Math_fround($22_1 + Math_fround(1.25));
                          if ($6_1 >>> 0 > 2139095040) {
                           break block84
                          }
                          block86 : {
                           block87 : {
                            block85 : {
                             if (!(($6_1 & 1073741823) != 1065353216 ? $6_1 : 0)) {
                              if (($9_1 | 0) >= 0) {
                               break block83
                              }
                              if (($6_1 | 0) != 1065353216) {
                               break block85
                              }
                              $7_1 = Math_fround($7_1 - $7_1);
                              $10_1 = Math_fround($7_1 / $7_1);
                              break block84;
                             }
                             if (($9_1 | 0) >= 0) {
                              break block86
                             }
                             break block87;
                            }
                            $10_1 = $7_1;
                            break block84;
                           }
                           $7_1 = Math_fround($22_1 - $22_1);
                           $10_1 = Math_fround($7_1 / $7_1);
                           break block84;
                          }
                          $9_1 = $6_1 >>> 0 < 8388608;
                          $47_1 = $9_1 ? (wasm2js_scratch_store_f32(Math_fround($7_1 * Math_fround(16777216.0))), wasm2js_scratch_load_i32(2)) : $6_1;
                          $6_1 = $47_1 & 8388607;
                          $32_1 = $6_1 | 1065353216;
                          $9_1 = ($47_1 >> 23) + ($9_1 ? -151 : -127) | 0;
                          block88 : {
                           if ($6_1 >>> 0 < 1885298) {
                            break block88
                           }
                           if ($6_1 >>> 0 < 6140887) {
                            $15_1 = 1;
                            break block88;
                           }
                           $32_1 = $6_1 | 1056964608;
                           $9_1 = $9_1 + 1 | 0;
                          }
                          $6_1 = $15_1 << 2;
                          $7_1 = HEAPF32[$6_1 + 1064008 >> 2];
                          $27_1 = (wasm2js_scratch_store_i32(2, $32_1), wasm2js_scratch_load_f32());
                          $31_1 = Math_fround(Math_fround(1.0) / Math_fround($7_1 + $27_1));
                          $19_1 = Math_fround($27_1 - $7_1);
                          $22_1 = Math_fround($19_1 * $31_1);
                          $10_1 = (wasm2js_scratch_store_i32(2, (wasm2js_scratch_store_f32($22_1), wasm2js_scratch_load_i32(2)) & -4096), wasm2js_scratch_load_f32());
                          $48_1 = Math_fround($10_1 * $10_1);
                          $35_1 = $31_1;
                          $31_1 = (wasm2js_scratch_store_i32(2, (($32_1 >>> 1 & 536866816) + ($15_1 << 21) | 0) + 541065216 | 0), wasm2js_scratch_load_f32());
                          $27_1 = Math_fround($35_1 * Math_fround(Math_fround($19_1 - Math_fround($31_1 * $10_1)) - Math_fround(Math_fround(Math_fround($7_1 - $31_1) + $27_1) * $10_1)));
                          $7_1 = Math_fround($22_1 * $22_1);
                          $31_1 = Math_fround(Math_fround($27_1 * Math_fround($22_1 + $10_1)) + Math_fround(Math_fround($7_1 * $7_1) * Math_fround(Math_fround($7_1 * Math_fround(Math_fround($7_1 * Math_fround(Math_fround($7_1 * Math_fround(Math_fround($7_1 * Math_fround(Math_fround($7_1 * Math_fround(.20697501301765442)) + Math_fround(.23066075146198273))) + Math_fround(.2727281153202057))) + Math_fround(.3333333432674408))) + Math_fround(.4285714328289032))) + Math_fround(.6000000238418579))));
                          $7_1 = (wasm2js_scratch_store_i32(2, (wasm2js_scratch_store_f32(Math_fround(Math_fround($48_1 + Math_fround(3.0)) + $31_1)), wasm2js_scratch_load_i32(2)) & -4096), wasm2js_scratch_load_f32());
                          $22_1 = Math_fround(Math_fround($27_1 * $7_1) + Math_fround($22_1 * Math_fround($31_1 - Math_fround(Math_fround($7_1 + Math_fround(-3.0)) - $48_1))));
                          $10_1 = Math_fround($10_1 * $7_1);
                          $7_1 = (wasm2js_scratch_store_i32(2, (wasm2js_scratch_store_f32(Math_fround($22_1 + $10_1)), wasm2js_scratch_load_i32(2)) & -4096), wasm2js_scratch_load_f32());
                          block91 : {
                           block89 : {
                            $27_1 = HEAPF32[$6_1 + 1064024 >> 2];
                            $22_1 = Math_fround(HEAPF32[$6_1 + 1064016 >> 2] + Math_fround(Math_fround(Math_fround($22_1 - Math_fround($7_1 - $10_1)) * Math_fround(.9617967009544373)) + Math_fround($7_1 * Math_fround(-1.1736857413779944e-04))));
                            $31_1 = Math_fround($7_1 * Math_fround(.9619140625));
                            $19_1 = Math_fround($9_1 | 0);
                            $10_1 = (wasm2js_scratch_store_i32(2, (wasm2js_scratch_store_f32(Math_fround(Math_fround($27_1 + Math_fround($22_1 + $31_1)) + $19_1)), wasm2js_scratch_load_i32(2)) & -4096), wasm2js_scratch_load_f32());
                            $7_1 = Math_fround($10_1 * Math_fround(1.25));
                            $10_1 = Math_fround(Math_fround($10_1 * Math_fround(0.0)) + Math_fround(Math_fround($22_1 - Math_fround(Math_fround(Math_fround($10_1 - $19_1) - $27_1) - $31_1)) * Math_fround(1.25)));
                            $22_1 = Math_fround($7_1 + $10_1);
                            $6_1 = (wasm2js_scratch_store_f32($22_1), wasm2js_scratch_load_i32(2));
                            if (($6_1 | 0) <= 1124073472) {
                             if (($6_1 | 0) == 1124073472) {
                              break block89
                             }
                             $15_1 = (wasm2js_scratch_store_f32($22_1), wasm2js_scratch_load_i32(2)) & 2147483647;
                             if ($15_1 >>> 0 > 1125515264) {
                              break block90
                             }
                             if (($6_1 | 0) != -1021968384) {
                              break block91
                             }
                             if (!($10_1 <= Math_fround($22_1 - $7_1))) {
                              break block91
                             }
                             break block90;
                            }
                            break block92;
                           }
                           if (Math_fround($10_1 + Math_fround(4.299566569443414e-08)) > Math_fround($22_1 - $7_1)) {
                            break block92
                           }
                           $15_1 = (wasm2js_scratch_store_f32($22_1), wasm2js_scratch_load_i32(2)) & 2147483647;
                          }
                          $9_1 = 0;
                          if ($15_1 >>> 0 > 1056964608) {
                           $15_1 = $6_1 + (8388608 >>> ($15_1 >>> 23 | 0) + 2 | 0) | 0;
                           $32_1 = $15_1 >>> 23 | 0;
                           $9_1 = ($15_1 & 8388607 | 8388608) >>> 22 - $32_1 | 0;
                           $9_1 = ($6_1 | 0) < 0 ? 0 - $9_1 | 0 : $9_1;
                           $7_1 = Math_fround($7_1 - (wasm2js_scratch_store_i32(2, $15_1 & -8388608 >> $32_1 + 1), wasm2js_scratch_load_f32()));
                           $6_1 = (wasm2js_scratch_store_f32(Math_fround($10_1 + $7_1)), wasm2js_scratch_load_i32(2));
                          }
                          $22_1 = (wasm2js_scratch_store_i32(2, $6_1 & -32768), wasm2js_scratch_load_f32());
                          $27_1 = Math_fround($22_1 * Math_fround(.693145751953125));
                          $22_1 = Math_fround(Math_fround($22_1 * Math_fround(1.4286065379565116e-06)) + Math_fround(Math_fround($10_1 - Math_fround($22_1 - $7_1)) * Math_fround(.6931471824645996)));
                          $7_1 = Math_fround($27_1 + $22_1);
                          $10_1 = Math_fround($7_1 * $7_1);
                          $10_1 = Math_fround($7_1 - Math_fround($10_1 * Math_fround(Math_fround($10_1 * Math_fround(Math_fround($10_1 * Math_fround(Math_fround($10_1 * Math_fround(Math_fround($10_1 * Math_fround(4.138136944220605e-08)) + Math_fround(-1.6533901998627698e-06))) + Math_fround(6.61375597701408e-05))) + Math_fround(-2.7777778450399637e-03))) + Math_fround(.1666666716337204))));
                          $35_1 = Math_fround(Math_fround($7_1 * $10_1) / Math_fround($10_1 + Math_fround(-2.0)));
                          $10_1 = Math_fround($22_1 - Math_fround($7_1 - $27_1));
                          $7_1 = Math_fround(Math_fround($7_1 - Math_fround($35_1 - Math_fround($10_1 + Math_fround($7_1 * $10_1)))) + Math_fround(1.0));
                          $6_1 = (wasm2js_scratch_store_f32($7_1), wasm2js_scratch_load_i32(2)) + ($9_1 << 23) | 0;
                          block93 : {
                           if (($6_1 | 0) >= 8388608) {
                            $7_1 = (wasm2js_scratch_store_i32(2, $6_1), wasm2js_scratch_load_f32());
                            break block93;
                           }
                           block94 : {
                            block96 : {
                             block95 : {
                              if (($9_1 | 0) <= 127) {
                               if (($9_1 | 0) >= -126) {
                                break block94
                               }
                               $7_1 = Math_fround($7_1 * Math_fround(1.9721522630525295e-31));
                               if ($9_1 >>> 0 <= 4294967067) {
                                break block95
                               }
                               $9_1 = $9_1 + 102 | 0;
                               break block94;
                              }
                              $7_1 = Math_fround($7_1 * Math_fround(1701411834604692317316873.0e14));
                              if ($9_1 >>> 0 > 254) {
                               break block96
                              }
                              $9_1 = $9_1 - 127 | 0;
                              break block94;
                             }
                             $7_1 = Math_fround($7_1 * Math_fround(1.9721522630525295e-31));
                             $9_1 = ($9_1 >>> 0 <= 4294966966 ? -330 : $9_1) + 204 | 0;
                             break block94;
                            }
                            $7_1 = Math_fround($7_1 * Math_fround(1701411834604692317316873.0e14));
                            $9_1 = ($9_1 >>> 0 >= 381 ? 381 : $9_1) - 254 | 0;
                           }
                           $7_1 = Math_fround($7_1 * (wasm2js_scratch_store_i32(2, ($9_1 << 23) + 1065353216 & 2139095040), wasm2js_scratch_load_f32()));
                          }
                          $7_1 = Math_fround($7_1 * Math_fround(1.0));
                         }
                         $10_1 = $7_1;
                         break block84;
                        }
                        $10_1 = Math_fround(Infinity);
                        break block84;
                       }
                       $10_1 = Math_fround(0.0);
                      }
                      $10_1 = Math_fround($16_1 / $10_1);
                      $7_1 = Math_fround($53_1 + Math_fround($46_1 * Math_fround($54_1 * $10_1)));
                      $12_1 = Math_fround($12_1 + Math_fround($46_1 * Math_fround(Math_fround($45_1 / $26_1) * $10_1)));
                      if (($0_1 | 0) >= ($14_1 | 0)) {
                       break block80
                      }
                      $0_1 = $1_1;
                      if (($14_1 | 0) >= ($0_1 | 0)) {
                       continue
                      }
                      break block80;
                     }
                     break;
                    };
                    $135($6_1, $38_1, 1051632);
                    wasm2js_trap();
                   }
                   if (($17_1 | 0) >= ($24_1 | 0)) {
                    break block79
                   }
                   $17_1 = (($17_1 | 0) < ($24_1 | 0)) + $17_1 | 0;
                   if (($24_1 | 0) >= ($17_1 | 0)) {
                    continue
                   }
                   break;
                  };
                 }
                 $10_1 = $154($12_1, $7_1);
                 $16_1 = $28_1 ? Math_fround(1.899999976158142) : Math_fround(1.350000023841858);
                 if ($10_1 > $16_1) {
                  $7_1 = Math_fround($16_1 * Math_fround($7_1 / $10_1));
                  $12_1 = Math_fround($16_1 * Math_fround($12_1 / $10_1));
                 }
                 HEAPF32[$4_1 + 412 >> 2] = $13_1 + Math_fround($12_1 * Math_fround(.5));
                 $12_1 = Math_fround(Math_fround($7_1 * Math_fround(.5)) + HEAPF32[$4_1 + 416 >> 2]);
                 HEAPF32[$4_1 + 416 >> 2] = $12_1;
                 break block78;
                }
                HEAPF32[$4_1 + 412 >> 2] = $7_1 * Math_fround(2.5);
                HEAP32[$4_1 + 432 >> 2] = HEAPU8[$4_1 + 648 | 0];
                HEAPF32[$4_1 + 416 >> 2] = Math_fround(HEAPU8[$21_1 + 3 | 0] - $29_1 | 0) * Math_fround(3.200000047683716);
                block97 : {
                 if (!($8_1 & 1)) {
                  $0_1 = 6;
                  if (HEAPU8[$4_1 + 511 | 0]) {
                   break block97
                  }
                  $0_1 = HEAP32[$4_1 + 424 >> 2];
                  if (($0_1 | 0) <= 0) {
                   break block98
                  }
                  $0_1 = $0_1 - 1 | 0;
                  break block97;
                 }
                 HEAP32[$4_1 + 416 >> 2] = -1055031034;
                 HEAP16[$4_1 + 512 >> 1] = 1;
                 $0_1 = HEAP32[$5_1 + 16 >> 2];
                 if (($0_1 | 0) == HEAP32[$5_1 + 8 >> 2]) {
                  $14($5_1 + 8 | 0)
                 }
                 $1_1 = HEAP32[$5_1 + 12 >> 2] + Math_imul($0_1, 40) | 0;
                 HEAP32[$1_1 + 8 >> 2] = 4;
                 HEAP32[$1_1 + 4 >> 2] = 1051283;
                 HEAP32[$1_1 >> 2] = 0;
                 HEAP32[$5_1 + 16 >> 2] = $0_1 + 1;
                 if (!HEAPU8[$4_1 + 511 | 0]) {
                  $0_1 = HEAP32[$4_1 + 424 >> 2];
                  if (($0_1 | 0) <= 0) {
                   break block99
                  }
                  $0_1 = $0_1 - 1 | 0;
                  HEAP32[$4_1 + 424 >> 2] = $0_1;
                  break block99;
                 }
                 $0_1 = 6;
                 HEAP32[$4_1 + 424 >> 2] = 6;
                 HEAP32[$4_1 + 432 >> 2] = HEAPU8[$4_1 + 648 | 0];
                 break block99;
                }
                HEAP32[$4_1 + 424 >> 2] = $0_1;
                break block98;
               }
               HEAP32[$4_1 + 412 >> 2] = 0;
               HEAP32[$4_1 + 416 >> 2] = 0;
               block106 : {
                block103 : {
                 block107 : {
                  block101 : {
                   block105 : {
                    block104 : {
                     block102 : {
                      block100 : {
                       if (($0_1 | 0) != 3) {
                        HEAPF32[$4_1 + 416 >> 2] = Math_fround(HEAPU8[$21_1 + 3 | 0] - $29_1 | 0) * Math_fround(2.799999952316284);
                        if (($0_1 | 0) != 2) {
                         break block100
                        }
                        if (!(($8_1 | $6_1) & 1)) {
                         break block101
                        }
                        $7_1 = Math_fround(-5.5);
                        break block102;
                       }
                       HEAPF32[$4_1 + 412 >> 2] = $7_1 * Math_fround(2.799999952316284);
                       if (!(($8_1 | HEAPU8[$21_1 + 3 | 0]) & 1)) {
                        break block103
                       }
                       HEAP32[$4_1 + 416 >> 2] = 1073741824;
                       HEAP8[$4_1 + 510 | 0] = 0;
                       break block104;
                      }
                      if (!(($1_1 | $8_1) & 1)) {
                       break block105
                      }
                      $7_1 = Math_fround(5.5);
                     }
                     HEAP32[$4_1 + 416 >> 2] = -1055031034;
                     HEAP8[$4_1 + 510 | 0] = 0;
                     HEAPF32[$4_1 + 412 >> 2] = $7_1;
                    }
                    $0_1 = HEAP32[$5_1 + 16 >> 2];
                    if (($0_1 | 0) == HEAP32[$5_1 + 8 >> 2]) {
                     $14($5_1 + 8 | 0)
                    }
                    $1_1 = HEAP32[$5_1 + 12 >> 2] + Math_imul($0_1, 40) | 0;
                    HEAP32[$1_1 + 8 >> 2] = 9;
                    HEAP32[$1_1 + 4 >> 2] = 1051274;
                    HEAP32[$1_1 >> 2] = 0;
                    HEAP32[$5_1 + 16 >> 2] = $0_1 + 1;
                    switch (HEAPU8[$4_1 + 510 | 0] - 1 | 0) {
                    case 1:
                     break block101;
                    case 2:
                     break block103;
                    case 0:
                     break block105;
                    default:
                     break block106;
                    };
                   }
                   $7_1 = Math_fround(HEAPF32[$4_1 + 396 >> 2] + Math_fround(-2.0));
                   break block107;
                  }
                  $7_1 = Math_fround(Math_fround(HEAPF32[$4_1 + 396 >> 2] + HEAPF32[$4_1 + 404 >> 2]) + Math_fround(2.0));
                 }
                 $10_1 = HEAPF32[$4_1 + 400 >> 2];
                 $12_1 = Math_fround(Math_floor(Math_fround(Math_fround($10_1 + Math_fround(2.0)) * Math_fround(.03125))));
                 if (Math_fround(Math_abs($12_1)) < Math_fround(2147483648.0)) {
                  $0_1 = ~~$12_1
                 } else {
                  $0_1 = -2147483648
                 }
                 $10_1 = Math_fround(Math_floor(Math_fround(Math_fround(Math_fround($10_1 + HEAPF32[$4_1 + 408 >> 2]) + Math_fround(-2.0)) * Math_fround(.03125))));
                 if (Math_fround(Math_abs($10_1)) < Math_fround(2147483648.0)) {
                  $1_1 = ~~$10_1
                 } else {
                  $1_1 = -2147483648
                 }
                 if (($0_1 | 0) > ($1_1 | 0)) {
                  break block106
                 }
                 $7_1 = Math_fround(Math_floor(Math_fround($7_1 * Math_fround(.03125))));
                 if (Math_fround(Math_abs($7_1)) < Math_fround(2147483648.0)) {
                  $6_1 = ~~$7_1
                 } else {
                  $6_1 = -2147483648
                 }
                 block109 : {
                  if (($0_1 | 0) < ($1_1 | 0)) {
                   while (1) {
                    $9_1 = $22($4_1, $6_1, $0_1) & 255;
                    if (!(1 << $9_1 & 138759041 ? $9_1 >>> 0 <= 27 : 0)) {
                     if (($30($4_1, $6_1, $0_1) & 255) == 3) {
                      break block108
                     }
                    }
                    $0_1 = $0_1 + 1 | 0;
                    if (($1_1 | 0) != ($0_1 | 0)) {
                     continue
                    }
                    break block109;
                   }
                  }
                  if (($0_1 | 0) != ($1_1 | 0)) {
                   break block106
                  }
                 }
                 $0_1 = $22($4_1, $6_1, $1_1) & 255;
                 if (1 << $0_1 & 138759041 ? $0_1 >>> 0 <= 27 : 0) {
                  break block106
                 }
                 if (($30($4_1, $6_1, $1_1) & 255) == 3) {
                  break block108
                 }
                 break block106;
                }
                $7_1 = HEAPF32[$4_1 + 396 >> 2];
                $10_1 = Math_fround(Math_floor(Math_fround(Math_fround($7_1 + Math_fround(2.0)) * Math_fround(.03125))));
                if (Math_fround(Math_abs($10_1)) < Math_fround(2147483648.0)) {
                 $0_1 = ~~$10_1
                } else {
                 $0_1 = -2147483648
                }
                $7_1 = Math_fround(Math_floor(Math_fround(Math_fround(Math_fround($7_1 + HEAPF32[$4_1 + 404 >> 2]) + Math_fround(-2.0)) * Math_fround(.03125))));
                if (Math_fround(Math_abs($7_1)) < Math_fround(2147483648.0)) {
                 $1_1 = ~~$7_1
                } else {
                 $1_1 = -2147483648
                }
                if (($0_1 | 0) > ($1_1 | 0)) {
                 break block106
                }
                $7_1 = Math_fround(Math_floor(Math_fround(Math_fround(HEAPF32[$4_1 + 400 >> 2] + Math_fround(-2.0)) * Math_fround(.03125))));
                if (Math_fround(Math_abs($7_1)) < Math_fround(2147483648.0)) {
                 $6_1 = ~~$7_1
                } else {
                 $6_1 = -2147483648
                }
                block110 : {
                 if (($0_1 | 0) < ($1_1 | 0)) {
                  while (1) {
                   $9_1 = $22($4_1, $0_1, $6_1) & 255;
                   if (!(1 << $9_1 & 138759041 ? $9_1 >>> 0 <= 27 : 0)) {
                    if (($30($4_1, $0_1, $6_1) & 255) == 3) {
                     break block108
                    }
                   }
                   $0_1 = $0_1 + 1 | 0;
                   if (($1_1 | 0) != ($0_1 | 0)) {
                    continue
                   }
                   break block110;
                  }
                 }
                 if (($0_1 | 0) != ($1_1 | 0)) {
                  break block106
                 }
                }
                $0_1 = $22($4_1, $1_1, $6_1) & 255;
                if (1 << $0_1 & 138759041 ? $0_1 >>> 0 <= 27 : 0) {
                 break block106
                }
                if (($30($4_1, $1_1, $6_1) & 255) == 3) {
                 break block108
                }
               }
               HEAP8[$4_1 + 510 | 0] = 0;
               break block108;
              }
              $7_1 = Math_fround(HEAPF32[$4_1 + 416 >> 2] + Math_fround(.10000000149011612));
              $7_1 = $7_1 != $7_1 ? Math_fround(2.0) : $7_1;
              HEAPF32[$4_1 + 416 >> 2] = $7_1 < Math_fround(2.0) ? $7_1 : Math_fround(2.0);
              if (__wasm_i64_urem(HEAP32[$4_1 + 88 >> 2], HEAP32[$4_1 + 92 >> 2], 3) | i64toi32_i32$HIGH_BITS) {
               break block108
              }
              $13($4_1, 2, Math_fround(Math_fround(HEAPF32[$4_1 + 396 >> 2] + Math_fround(HEAPF32[$4_1 + 404 >> 2] * Math_fround(.5))) + Math_fround(HEAPF32[$4_1 + 420 >> 2] * Math_fround(-12.0))), Math_fround(HEAPF32[$4_1 + 400 >> 2] + Math_fround(HEAPF32[$4_1 + 408 >> 2] * Math_fround(.5))), 5, 2);
              break block108;
             }
             block114 : {
              block113 : {
               block112 : {
                block111 : {
                 if (($34_1 | 0) != 11) {
                  if ($40_1) {
                   break block111
                  }
                  if (($41_1 | 0) != 1) {
                   break block111
                  }
                  if (!($12_1 > Math_fround(0.0))) {
                   break block111
                  }
                  if (!($23_1 & 1)) {
                   break block111
                  }
                  $0_1 = HEAPU8[$4_1 + 516 | 0];
                  HEAP8[$4_1 + 515 | 0] = $0_1 ^ 1;
                  if ($0_1) {
                   break block112
                  }
                  $7_1 = Math_fround($12_1 + Math_fround(.15000000596046448));
                  $7_1 = $7_1 != $7_1 ? Math_fround(2.0) : $7_1;
                  HEAPF32[$4_1 + 416 >> 2] = ($7_1 < Math_fround(2.0) ? $7_1 : Math_fround(2.0)) + Math_fround($20_1 * Math_fround(-.550000011920929));
                  break block108;
                 }
                 if ($8_1 & 1) {
                  break block113
                 }
                 $7_1 = Math_fround($12_1 + Math_fround(.11999999731779099));
                 $7_1 = $29_1 ? Math_fround($7_1 + Math_fround(-.44999998807907104)) : $7_1;
                 $7_1 = HEAPU8[$21_1 + 3 | 0] ? Math_fround($7_1 + Math_fround(.3499999940395355)) : $7_1;
                 break block114;
                }
                HEAP8[$4_1 + 515 | 0] = 0;
               }
               $7_1 = Math_fround(Math_fround($12_1 + Math_fround(.550000011920929)) - $20_1);
               $7_1 = $7_1 != $7_1 ? Math_fround(12.0) : $7_1;
               HEAPF32[$4_1 + 416 >> 2] = $7_1 < Math_fround(12.0) ? $7_1 : Math_fround(12.0);
               break block108;
              }
              HEAP32[$4_1 + 416 >> 2] = -1061578342;
              $0_1 = HEAP32[$5_1 + 16 >> 2];
              if (($0_1 | 0) == HEAP32[$5_1 + 8 >> 2]) {
               $14($5_1 + 8 | 0)
              }
              $1_1 = HEAP32[$5_1 + 12 >> 2] + Math_imul($0_1, 40) | 0;
              HEAP32[$1_1 + 8 >> 2] = 4;
              HEAP32[$1_1 + 4 >> 2] = 1051270;
              HEAP32[$1_1 >> 2] = 0;
              HEAP32[$5_1 + 16 >> 2] = $0_1 + 1;
              $7_1 = HEAPF32[$4_1 + 416 >> 2];
             }
             $7_1 = $7_1 < Math_fround(-6.5) ? Math_fround(-6.5) : $7_1;
             HEAPF32[$4_1 + 416 >> 2] = $7_1 > Math_fround(4.800000190734863) ? Math_fround(4.800000190734863) : $7_1;
            }
            block115 : {
             if (!HEAPU8[$4_1 + 511 | 0]) {
              $0_1 = HEAP32[$4_1 + 424 >> 2];
              if (($0_1 | 0) <= 0) {
               break block115
              }
              $0_1 = $0_1 - 1 | 0;
              HEAP32[$4_1 + 424 >> 2] = $0_1;
              break block115;
             }
             $0_1 = 6;
             HEAP32[$4_1 + 424 >> 2] = 6;
             HEAP32[$4_1 + 432 >> 2] = HEAPU8[$4_1 + 648 | 0];
            }
            if (!($8_1 & 1)) {
             break block98
            }
           }
           HEAP32[$4_1 + 428 >> 2] = 7;
           $1_1 = 0;
           break block116;
          }
          $6_1 = HEAP32[$4_1 + 428 >> 2];
          $1_1 = 1;
          if (($6_1 | 0) <= 0) {
           break block116
          }
          HEAP32[$4_1 + 428 >> 2] = $6_1 - 1;
          $1_1 = ($6_1 | 0) == 1;
         }
         block117 : {
          if ($1_1) {
           break block117
          }
          if (HEAP8[$4_1 + 514 | 0] & 1) {
           break block117
          }
          if (HEAP8[$4_1 + 513 | 0] & 1) {
           break block117
          }
          if (HEAPU8[$4_1 + 510 | 0]) {
           break block117
          }
          if (($0_1 | 0) <= 0) {
           $0_1 = HEAP32[$4_1 + 432 >> 2];
           if (($0_1 | 0) <= 0) {
            break block117
           }
           HEAP8[$4_1 + 516 | 0] = 0;
           HEAP8[$4_1 + 512 | 0] = 1;
           HEAP32[$4_1 + 428 >> 2] = 0;
           HEAP32[$4_1 + 416 >> 2] = -1055182029;
           HEAP32[$4_1 + 432 >> 2] = $0_1 - 1;
           $13($4_1, 4, Math_fround(HEAPF32[$4_1 + 396 >> 2] + Math_fround(HEAPF32[$4_1 + 404 >> 2] * Math_fround(.5))), Math_fround(HEAPF32[$4_1 + 400 >> 2] + HEAPF32[$4_1 + 408 >> 2]), 18, 10);
           HEAP32[$5_1 + 112 >> 2] = 5;
           HEAP32[$5_1 + 108 >> 2] = 1051168;
           HEAP32[$5_1 + 104 >> 2] = 1;
           HEAP32[$5_1 + 72 >> 2] = 9;
           HEAP32[$5_1 + 68 >> 2] = 1051287;
           HEAP32[$5_1 + 64 >> 2] = 0;
           HEAP32[$5_1 + 56 >> 2] = 0;
           HEAP32[$5_1 + 60 >> 2] = 2;
           $7($5_1 + 8 | 0, $5_1 + 56 | 0);
           break block117;
          }
          $12_1 = Math_fround(11.5);
          block118 : {
           if ($33_1 & 1) {
            break block118
           }
           if (Math_fround(Math_abs(HEAPF32[$4_1 + 412 >> 2])) > Math_fround(5.400000095367432)) {
            break block118
           }
           $12_1 = Math_fround(10.699999809265137);
          }
          HEAP8[$4_1 + 516 | 0] = 0;
          HEAP8[$4_1 + 511 | 0] = 0;
          HEAP8[$4_1 + 512 | 0] = 1;
          HEAP32[$4_1 + 424 >> 2] = 0;
          HEAP32[$4_1 + 428 >> 2] = 0;
          HEAPF32[$4_1 + 416 >> 2] = -$12_1;
          $13($4_1, 2, Math_fround(HEAPF32[$4_1 + 396 >> 2] + Math_fround(HEAPF32[$4_1 + 404 >> 2] * Math_fround(.5))), Math_fround(HEAPF32[$4_1 + 400 >> 2] + HEAPF32[$4_1 + 408 >> 2]), 16, 5);
          HEAP32[$5_1 + 112 >> 2] = 5;
          HEAP32[$5_1 + 108 >> 2] = 1051168;
          HEAP32[$5_1 + 104 >> 2] = 1;
          HEAP32[$5_1 + 72 >> 2] = 4;
          HEAP32[$5_1 + 68 >> 2] = 1051283;
          HEAP32[$5_1 + 64 >> 2] = 0;
          HEAP32[$5_1 + 56 >> 2] = 0;
          HEAP32[$5_1 + 60 >> 2] = 2;
          $7($5_1 + 8 | 0, $5_1 + 56 | 0);
         }
         $12_1 = HEAPF32[$4_1 + 416 >> 2];
         block119 : {
          if ($23_1 & 1) {
           break block119
          }
          if (!(HEAP8[$4_1 + 512 | 0] & 1)) {
           break block119
          }
          if (!($12_1 < Math_fround(-3.5))) {
           break block119
          }
          HEAP8[$4_1 + 512 | 0] = 0;
          $12_1 = Math_fround($12_1 * Math_fround(.550000011920929));
          HEAPF32[$4_1 + 416 >> 2] = $12_1;
         }
         if ($12_1 >= Math_fround(0.0)) {
          HEAP8[$4_1 + 512 | 0] = 0
         }
         $20_1 = HEAPF32[$4_1 + 408 >> 2];
         $12_1 = HEAPF32[$4_1 + 400 >> 2];
         $7_1 = HEAPF32[$4_1 + 396 >> 2];
         block120 : {
          if (HEAP32[$4_1 + 480 >> 2] <= 0) {
           break block120
          }
          $10_1 = Math_fround(Math_floor(Math_fround(Math_fround($12_1 + Math_fround(2.0)) * Math_fround(.03125))));
          if (Math_fround(Math_abs($10_1)) < Math_fround(2147483648.0)) {
           $0_1 = ~~$10_1
          } else {
           $0_1 = -2147483648
          }
          $10_1 = Math_fround(Math_floor(Math_fround(Math_fround(Math_fround($12_1 + $20_1) + Math_fround(-2.0)) * Math_fround(.03125))));
          if (Math_fround(Math_abs($10_1)) < Math_fround(2147483648.0)) {
           $1_1 = ~~$10_1
          } else {
           $1_1 = -2147483648
          }
          if (($0_1 | 0) > ($1_1 | 0)) {
           break block120
          }
          $7_1 = Math_fround(Math_floor(Math_fround((HEAPF32[$4_1 + 420 >> 2] > Math_fround(0.0) ? Math_fround(Math_fround($7_1 + HEAPF32[$4_1 + 404 >> 2]) + Math_fround(6.0)) : Math_fround($7_1 + Math_fround(-6.0))) * Math_fround(.03125))));
          if (Math_fround(Math_abs($7_1)) < Math_fround(2147483648.0)) {
           $6_1 = ~~$7_1
          } else {
           $6_1 = -2147483648
          }
          while (1) {
           if (($22($4_1, $6_1, $0_1) & 255) == 21) {
            $23($4_1, $5_1 + 8 | 0, $6_1, $0_1)
           }
           $9_1 = ($0_1 | 0) < ($1_1 | 0);
           if ($9_1) {
            $0_1 = $0_1 + $9_1 | 0;
            if (($1_1 | 0) >= ($0_1 | 0)) {
             continue
            }
           }
           break;
          };
          $20_1 = HEAPF32[$4_1 + 408 >> 2];
          $12_1 = HEAPF32[$4_1 + 400 >> 2];
          $7_1 = HEAPF32[$4_1 + 396 >> 2];
         }
         $10_1 = HEAPF32[$4_1 + 412 >> 2];
         $7_1 = Math_fround($10_1 + $7_1);
         HEAPF32[$4_1 + 396 >> 2] = $7_1;
         $13_1 = Math_fround(Math_floor(Math_fround(Math_fround($12_1 + Math_fround(2.0)) * Math_fround(.03125))));
         if (Math_fround(Math_abs($13_1)) < Math_fround(2147483648.0)) {
          $0_1 = ~~$13_1
         } else {
          $0_1 = -2147483648
         }
         $12_1 = Math_fround(Math_floor(Math_fround(Math_fround(Math_fround($12_1 + $20_1) + Math_fround(-2.0)) * Math_fround(.03125))));
         if (Math_fround(Math_abs($12_1)) < Math_fround(2147483648.0)) {
          $1_1 = ~~$12_1
         } else {
          $1_1 = -2147483648
         }
         block121 : {
          block124 : {
           block123 : {
            block122 : {
             if (!($10_1 > Math_fround(0.0))) {
              if (!($10_1 < Math_fround(0.0))) {
               break block121
              }
              if (($0_1 | 0) > ($1_1 | 0)) {
               break block121
              }
              $7_1 = Math_fround(Math_floor(Math_fround($7_1 * Math_fround(.03125))));
              if (Math_fround(Math_abs($7_1)) < Math_fround(2147483648.0)) {
               $6_1 = ~~$7_1
              } else {
               $6_1 = -2147483648
              }
              while (1) {
               $9_1 = $22($4_1, $6_1, $0_1) & 255;
               if ($9_1 >>> 0 > 27) {
                break block122
               }
               if (!(1 << $9_1 & 138759041)) {
                break block122
               }
               if (($0_1 | 0) >= ($1_1 | 0)) {
                break block121
               }
               $0_1 = (($0_1 | 0) < ($1_1 | 0)) + $0_1 | 0;
               if (($1_1 | 0) >= ($0_1 | 0)) {
                continue
               }
               break;
              };
              break block121;
             }
             if (($0_1 | 0) > ($1_1 | 0)) {
              break block121
             }
             $7_1 = Math_fround(Math_floor(Math_fround(Math_fround($7_1 + HEAPF32[$4_1 + 404 >> 2]) * Math_fround(.03125))));
             if (Math_fround(Math_abs($7_1)) < Math_fround(2147483648.0)) {
              $6_1 = ~~$7_1
             } else {
              $6_1 = -2147483648
             }
             while (1) {
              $9_1 = $22($4_1, $6_1, $0_1) & 255;
              if ($9_1 >>> 0 > 27) {
               break block123
              }
              if (!(1 << $9_1 & 138759041)) {
               break block123
              }
              if (($0_1 | 0) >= ($1_1 | 0)) {
               break block121
              }
              $0_1 = (($0_1 | 0) < ($1_1 | 0)) + $0_1 | 0;
              if (($1_1 | 0) >= ($0_1 | 0)) {
               continue
              }
              break;
             };
             break block121;
            }
            HEAP32[$4_1 + 412 >> 2] = 0;
            $9_1 = 1;
            HEAPF32[$4_1 + 396 >> 2] = Math_fround($6_1 + 1 | 0) * Math_fround(32.0);
            if (($30($4_1, $6_1, $0_1) & 255) != 3) {
             break block121
            }
            if (HEAPU8[$4_1 + 511 | 0]) {
             break block121
            }
            if (HEAP8[$4_1 + 514 | 0] & 1) {
             break block121
            }
            $7_1 = Math_fround(-1.0);
            break block124;
           }
           HEAP32[$4_1 + 412 >> 2] = 0;
           HEAPF32[$4_1 + 396 >> 2] = Math_fround(Math_fround($6_1 | 0) * Math_fround(32.0)) - HEAPF32[$4_1 + 404 >> 2];
           if (($30($4_1, $6_1, $0_1) & 255) != 3) {
            break block121
           }
           if (HEAPU8[$4_1 + 511 | 0]) {
            break block121
           }
           if (HEAP8[$4_1 + 514 | 0] & 1) {
            break block121
           }
           $9_1 = 2;
           $7_1 = Math_fround(1.0);
          }
          HEAPF32[$4_1 + 420 >> 2] = $7_1;
          HEAP8[$4_1 + 510 | 0] = $9_1;
         }
         $17_1 = HEAPU8[$4_1 + 511 | 0];
         $1_1 = 0;
         HEAP8[$4_1 + 511 | 0] = 0;
         $12_1 = HEAPF32[$4_1 + 400 >> 2];
         $10_1 = HEAPF32[$4_1 + 416 >> 2];
         $7_1 = Math_fround($12_1 + $10_1);
         HEAPF32[$4_1 + 400 >> 2] = $7_1;
         $13_1 = HEAPF32[$4_1 + 396 >> 2];
         $16_1 = Math_fround(Math_floor(Math_fround(Math_fround($13_1 + Math_fround(2.0)) * Math_fround(.03125))));
         if (Math_fround(Math_abs($16_1)) < Math_fround(2147483648.0)) {
          $0_1 = ~~$16_1
         } else {
          $0_1 = -2147483648
         }
         $13_1 = Math_fround(Math_floor(Math_fround(Math_fround(Math_fround($13_1 + HEAPF32[$4_1 + 404 >> 2]) + Math_fround(-2.0)) * Math_fround(.03125))));
         if (Math_fround(Math_abs($13_1)) < Math_fround(2147483648.0)) {
          $9_1 = ~~$13_1
         } else {
          $9_1 = -2147483648
         }
         block125 : {
          if (!($10_1 >= Math_fround(0.0))) {
           if (($0_1 | 0) > ($9_1 | 0)) {
            break block125
           }
           $7_1 = Math_fround(Math_floor(Math_fround($7_1 * Math_fround(.03125))));
           if (Math_fround(Math_abs($7_1)) < Math_fround(2147483648.0)) {
            $1_1 = ~~$7_1
           } else {
            $1_1 = -2147483648
           }
           while (1) {
            block126 : {
             $6_1 = $22($4_1, $0_1, $1_1) & 255;
             if ($6_1 >>> 0 > 27) {
              break block126
             }
             if (!(1 << $6_1 & 138759041)) {
              break block126
             }
             if (($0_1 | 0) >= ($9_1 | 0)) {
              break block125
             }
             $0_1 = (($0_1 | 0) < ($9_1 | 0)) + $0_1 | 0;
             if (($9_1 | 0) >= ($0_1 | 0)) {
              continue
             }
             break block125;
            }
            break;
           };
           HEAP32[$4_1 + 416 >> 2] = 0;
           HEAPF32[$4_1 + 400 >> 2] = Math_fround($1_1 + 1 | 0) * Math_fround(32.0);
           block127 : {
            if (($30($4_1, $0_1, $1_1) & 255) != 3) {
             break block127
            }
            if (HEAP8[$4_1 + 514 | 0] & 1) {
             break block127
            }
            HEAP8[$4_1 + 510 | 0] = 3;
            break block125;
           }
           $0_1 = HEAP32[$5_1 + 16 >> 2];
           if (($0_1 | 0) == HEAP32[$5_1 + 8 >> 2]) {
            $14($5_1 + 8 | 0)
           }
           $1_1 = HEAP32[$5_1 + 12 >> 2] + Math_imul($0_1, 40) | 0;
           HEAP32[$1_1 + 8 >> 2] = 4;
           HEAP32[$1_1 + 4 >> 2] = 1051296;
           HEAP32[$1_1 >> 2] = 0;
           HEAP32[$5_1 + 16 >> 2] = $0_1 + 1;
           break block125;
          }
          $35_1 = $12_1;
          $12_1 = HEAPF32[$4_1 + 408 >> 2];
          $13_1 = Math_fround($35_1 + $12_1);
          $7_1 = Math_fround(Math_floor(Math_fround(Math_fround($12_1 + $7_1) * Math_fround(.03125))));
          if (Math_fround(Math_abs($7_1)) < Math_fround(2147483648.0)) {
           $8_1 = ~~$7_1
          } else {
           $8_1 = -2147483648
          }
          $7_1 = Math_fround(Math_fround($8_1 | 0) * Math_fround(32.0));
          $12_1 = Math_fround($7_1 + Math_fround(6.0));
          $14_1 = HEAPU8[$21_1 + 3 | 0];
          block132 : {
           while (1) {
            $6_1 = $0_1;
            if ($1_1 & 1) {
             break block125
            }
            if (($0_1 | 0) > ($9_1 | 0)) {
             break block125
            }
            $15_1 = 0;
            $1_1 = $14_1;
            $11_1 = $1_1;
            block129 : {
             block130 : {
              block128 : {
               block131 : {
                $21_1 = $22($4_1, $0_1, $8_1);
                $0_1 = $21_1 & 255;
                switch ($0_1 - 7 | 0) {
                case 0:
                 break block128;
                case 1:
                 break block129;
                case 2:
                 break block130;
                default:
                 break block131;
                };
               }
               if (($0_1 | 0) == 16) {
                break block130
               }
               if (($0_1 | 0) == 22) {
                break block130
               }
               break block129;
              }
              $1_1 = $14_1 | HEAPU8[$4_1 + 661 | 0] ^ 1;
             }
             $15_1 = ($1_1 ^ 1) & $12_1 >= $13_1;
             $11_1 = $1_1 & $14_1;
            }
            if ($0_1 >>> 0 > 27) {
             break block132
            }
            if (!(1 << $0_1 & 138759041)) {
             break block132
            }
            $1_1 = ($6_1 | 0) >= ($9_1 | 0);
            $0_1 = $6_1 + (($6_1 | 0) < ($9_1 | 0)) | 0;
            if (!$15_1) {
             continue
            }
            break;
           };
           $15_1 = 1;
          }
          $12_1 = HEAPF32[$4_1 + 408 >> 2];
          $13_1 = Math_fround($7_1 - $12_1);
          HEAPF32[$4_1 + 400 >> 2] = $13_1;
          block138 : {
           block140 : {
            block133 : {
             block134 : {
              if (!HEAPU8[$4_1 + 516 | 0]) {
               if (!((($21_1 & 255) != 20 | $11_1) & 1)) {
                break block133
               }
               if ((($30($4_1, $6_1, $8_1) & 255) != 1 | $11_1) & 1) {
                break block134
               }
               HEAP32[$4_1 + 416 >> 2] = -1050463437;
               $13($4_1, 0, Math_fround(Math_fround(Math_fround($6_1 | 0) * Math_fround(32.0)) + Math_fround(16.0)), $7_1, 14, 12);
               HEAP32[$5_1 + 112 >> 2] = 6;
               HEAP32[$5_1 + 108 >> 2] = 1050942;
               HEAP32[$5_1 + 104 >> 2] = 1;
               HEAP32[$5_1 + 72 >> 2] = 6;
               HEAP32[$5_1 + 68 >> 2] = 1050936;
               HEAP32[$5_1 + 64 >> 2] = 0;
               HEAP32[$5_1 + 56 >> 2] = 0;
               HEAP32[$5_1 + 60 >> 2] = 2;
               $7($5_1 + 8 | 0, $5_1 + 56 | 0);
               break block125;
              }
              HEAP8[$4_1 + 516 | 0] = 0;
              HEAP8[$4_1 + 511 | 0] = 1;
              HEAP32[$4_1 + 416 >> 2] = 0;
              $1_1 = HEAP32[$4_1 + 612 >> 2];
              HEAP32[$4_1 + 612 >> 2] = $1_1 + 1;
              $6_1 = HEAPU8[$4_1 + 669 | 0] != 1 ? 2 : HEAPU8[$4_1 + 509 | 0];
              $10_1 = Math_fround($12_1 + $13_1);
              $12_1 = Math_fround($10_1 + Math_fround(-6.0));
              $7_1 = Math_fround(HEAPF32[$4_1 + 396 >> 2] + Math_fround(HEAPF32[$4_1 + 404 >> 2] * Math_fround(.5)));
              $0_1 = HEAP32[$4_1 + 308 >> 2];
              if (($0_1 | 0) == HEAP32[$4_1 + 300 >> 2]) {
               $20($4_1 + 300 | 0)
              }
              HEAP32[$4_1 + 308 >> 2] = $0_1 + 1;
              $0_1 = HEAP32[$4_1 + 304 >> 2] + Math_imul($0_1, 36) | 0;
              HEAP8[$0_1 + 33 | 0] = 2;
              HEAP8[$0_1 + 34 | 0] = 1;
              HEAP8[$0_1 + 32 | 0] = $6_1;
              HEAP32[$0_1 + 28 >> 2] = 1119879168;
              HEAP32[$0_1 + 20 >> 2] = 16;
              HEAP32[$0_1 + 24 >> 2] = 16;
              HEAP32[$0_1 + 12 >> 2] = 0;
              HEAP32[$0_1 + 16 >> 2] = 0;
              HEAPF32[$0_1 + 8 >> 2] = $12_1;
              HEAPF32[$0_1 + 4 >> 2] = $7_1;
              HEAP32[$0_1 >> 2] = $1_1;
              $12_1 = HEAPF32[$4_1 + 592 >> 2];
              $12_1 = $12_1 != $12_1 ? Math_fround(6.0) : $12_1;
              HEAPF32[$4_1 + 592 >> 2] = $12_1 > Math_fround(6.0) ? $12_1 : Math_fround(6.0);
              HEAP32[$5_1 + 112 >> 2] = 5;
              HEAP32[$5_1 + 108 >> 2] = 1050914;
              HEAP32[$5_1 + 104 >> 2] = 1;
              HEAP32[$5_1 + 72 >> 2] = 4;
              HEAP32[$5_1 + 68 >> 2] = 1051712;
              HEAP32[$5_1 + 64 >> 2] = 0;
              HEAP32[$5_1 + 56 >> 2] = 0;
              HEAP32[$5_1 + 60 >> 2] = 2;
              $12_1 = Math_fround(Math_floor(Math_fround($7_1 * Math_fround(.03125))));
              if (Math_fround(Math_abs($12_1)) < Math_fround(2147483648.0)) {
               $6_1 = ~~$12_1
              } else {
               $6_1 = -2147483648
              }
              $12_1 = Math_fround(Math_floor(Math_fround(Math_fround($10_1 + Math_fround(3.0)) * Math_fround(.03125))));
              if (Math_fround(Math_abs($12_1)) < Math_fround(2147483648.0)) {
               $1_1 = ~~$12_1
              } else {
               $1_1 = -2147483648
              }
              $7($5_1 + 8 | 0, $5_1 + 56 | 0);
              $0_1 = -1;
              while (1) {
               $9_1 = $0_1 + $6_1 | 0;
               if (($22($4_1, $9_1, $1_1) & 255) == 21) {
                $23($4_1, $5_1 + 8 | 0, $9_1, $1_1)
               }
               $9_1 = ($0_1 | 0) == 1;
               if (!$9_1) {
                $0_1 = $9_1 ? 1 : $0_1 + 1 | 0;
                if (($0_1 | 0) <= 1) {
                 continue
                }
               }
               break;
              };
              block137 : {
               switch (HEAPU8[$4_1 + 669 | 0] - 1 | 0) {
               case 0:
                $0_1 = HEAPU8[$4_1 + 509 | 0];
                $31($4_1, $6_1, $1_1, $0_1);
                $13($4_1, 0, $7_1, $10_1, $0_1 >>> 0 < 4 ? 252120576 >>> ($0_1 << 3) | 0 : 0, 18);
                break block138;
               case 1:
                $13($4_1, 4, $7_1, $10_1, 5, 18);
                break block138;
               default:
                break block137;
               };
              }
              $12_1 = Math_fround(Math_fround(Math_fround($1_1 | 0) * Math_fround(32.0)) + Math_fround(16.0));
              $0_1 = -1;
              while (1) {
               $9_1 = $0_1 + $6_1 | 0;
               $11_1 = $22($4_1, $9_1, $1_1);
               block139 : {
                if (!($11_1 & 255)) {
                 break block139
                }
                if ($26($11_1, HEAPU8[$4_1 + 649 | 0]) >>> 0 > 2) {
                 break block139
                }
                $28($4_1, $9_1, $1_1, 0);
                $13($4_1, 5, Math_fround(Math_fround(Math_fround($9_1 | 0) * Math_fround(32.0)) + Math_fround(16.0)), $12_1, $27($11_1), 6);
               }
               $9_1 = ($0_1 | 0) == 1;
               if ($9_1) {
                break block140
               }
               $0_1 = $9_1 ? 1 : $0_1 + 1 | 0;
               if (($0_1 | 0) <= 1) {
                continue
               }
               break;
              };
              break block140;
             }
             HEAP8[$4_1 + 511 | 0] = 1;
             HEAP32[$4_1 + 416 >> 2] = 0;
             block141 : {
              if (!($10_1 > Math_fround(6.0))) {
               break block141
              }
              if ($17_1 & 1) {
               break block141
              }
              HEAP32[$4_1 + 492 >> 2] = 8;
              $13($4_1, 2, Math_fround(HEAPF32[$4_1 + 396 >> 2] + Math_fround(HEAPF32[$4_1 + 404 >> 2] * Math_fround(.5))), Math_fround(HEAPF32[$4_1 + 400 >> 2] + HEAPF32[$4_1 + 408 >> 2]), 16, 6);
              $0_1 = HEAP32[$5_1 + 16 >> 2];
              if (($0_1 | 0) == HEAP32[$5_1 + 8 >> 2]) {
               $14($5_1 + 8 | 0)
              }
              $1_1 = HEAP32[$5_1 + 12 >> 2] + Math_imul($0_1, 40) | 0;
              HEAP32[$1_1 + 8 >> 2] = 4;
              HEAP32[$1_1 + 4 >> 2] = 1051306;
              HEAP32[$1_1 >> 2] = 0;
              HEAP32[$5_1 + 16 >> 2] = $0_1 + 1;
             }
             if ($15_1) {
              break block125
             }
             $0_1 = $8_1 - 1 | 0;
             $1_1 = $22($4_1, $6_1, $0_1) & 255;
             if ($1_1 >>> 0 > 27) {
              break block125
             }
             if (!(1 << $1_1 & 138759041)) {
              break block125
             }
             if (($22($4_1, $6_1, $0_1) & 239) == 11) {
              break block125
             }
             $0_1 = HEAP32[$4_1 + 400 >> 2];
             HEAP32[$4_1 + 496 >> 2] = HEAP32[$4_1 + 396 >> 2];
             HEAP32[$4_1 + 500 >> 2] = $0_1;
             break block125;
            }
            HEAP32[$4_1 + 432 >> 2] = HEAPU8[$4_1 + 648 | 0];
            HEAPF32[$4_1 + 416 >> 2] = $23_1 & 1 ? Math_fround(-17.299999237060547) : Math_fround(-15.5);
            $13($4_1, 0, Math_fround(Math_fround(Math_fround($6_1 | 0) * Math_fround(32.0)) + Math_fround(16.0)), $7_1, 12, 10);
            HEAP32[$5_1 + 112 >> 2] = 6;
            HEAP32[$5_1 + 108 >> 2] = 1050942;
            HEAP32[$5_1 + 104 >> 2] = 1;
            HEAP32[$5_1 + 72 >> 2] = 6;
            HEAP32[$5_1 + 68 >> 2] = 1051300;
            HEAP32[$5_1 + 64 >> 2] = 0;
            HEAP32[$5_1 + 56 >> 2] = 0;
            HEAP32[$5_1 + 60 >> 2] = 2;
            $7($5_1 + 8 | 0, $5_1 + 56 | 0);
            break block125;
           }
           $13($4_1, 2, $7_1, $10_1, 8, 14);
          }
          block144 : {
           block142 : {
            $1_1 = HEAP32[$4_1 + 164 >> 2];
            if ($1_1) {
             $0_1 = 0;
             $9_1 = 66;
             $11_1 = $1_1;
             while (1) {
              if ($0_1 >>> 0 >= $11_1 >>> 0) {
               break block142
              }
              $6_1 = HEAP32[$4_1 + 160 >> 2] + $9_1 | 0;
              block143 : {
               if (!HEAPU8[$6_1 | 0]) {
                break block143
               }
               if ($21($4_1, $0_1)) {
                break block143
               }
               $12_1 = Math_fround(HEAPF32[$6_1 - 62 >> 2] + Math_fround(HEAPF32[$6_1 - 54 >> 2] * Math_fround(.5)));
               if (!($154(Math_fround($12_1 - $7_1), Math_fround(Math_fround(HEAPF32[$6_1 - 58 >> 2] + Math_fround(HEAPF32[$6_1 - 50 >> 2] * Math_fround(.5))) - $10_1)) < Math_fround(96.0))) {
                break block143
               }
               $18($4_1, $5_1 + 8 | 0, $0_1, 2, $7_1 <= $12_1 ? Math_fround(1.0) : Math_fround(-1.0));
               $11_1 = HEAP32[$4_1 + 164 >> 2];
               if ($11_1 >>> 0 <= $0_1 >>> 0) {
                break block144
               }
               HEAP32[(HEAP32[$4_1 + 160 >> 2] + $9_1 | 0) - 42 >> 2] = -1061158912;
              }
              $9_1 = $9_1 + 72 | 0;
              $0_1 = $0_1 + 1 | 0;
              if (($1_1 | 0) != ($0_1 | 0)) {
               continue
              }
              break;
             };
            }
            if (HEAPU8[$4_1 + 71 | 0] == 2) {
             break block125
            }
            if (HEAPU8[$4_1 + 69 | 0] != 1) {
             break block125
            }
            if (HEAP8[$4_1 + 70 | 0] & 1) {
             break block125
            }
            if (!($154(Math_fround(Math_fround(HEAPF32[$4_1 + 16 >> 2] + Math_fround(HEAPF32[$4_1 + 24 >> 2] * Math_fround(.5))) - $7_1), Math_fround(Math_fround(HEAPF32[$4_1 + 20 >> 2] + Math_fround(HEAPF32[$4_1 + 28 >> 2] * Math_fround(.5))) - $10_1)) < Math_fround(110.0))) {
             break block125
            }
            $19($4_1, $5_1 + 8 | 0, 2, HEAPU8[$4_1 + 669 | 0] == 1, HEAPU8[$4_1 + 509 | 0]);
            break block125;
           }
           $135($0_1, $11_1, 1051716);
           wasm2js_trap();
          }
          $135($0_1, $11_1, 1051732);
          wasm2js_trap();
         }
         block145 : {
          if (!HEAPU8[$4_1 + 511 | 0]) {
           break block145
          }
          block146 : {
           if (HEAP32[$4_1 + 640 >> 2] <= 0) {
            break block146
           }
           if (HEAP32[$4_1 + 644 >> 2]) {
            break block146
           }
           HEAP32[$4_1 + 640 >> 2] = 0;
          }
          if (!HEAPU8[$4_1 + 510 | 0]) {
           break block145
          }
          HEAP8[$4_1 + 510 | 0] = 0;
         }
         block149 : {
          block147 : {
           block148 : {
            $7_1 = Math_fround(Math_floor(Math_fround(Math_fround(HEAPF32[$4_1 + 396 >> 2] + Math_fround(HEAPF32[$4_1 + 404 >> 2] * Math_fround(.5))) * Math_fround(.03125))));
            if (Math_fround(Math_abs($7_1)) < Math_fround(2147483648.0)) {
             $0_1 = ~~$7_1
            } else {
             $0_1 = -2147483648
            }
            $7_1 = Math_fround(Math_floor(Math_fround(Math_fround(Math_fround(HEAPF32[$4_1 + 400 >> 2] + HEAPF32[$4_1 + 408 >> 2]) + Math_fround(-2.0)) * Math_fround(.03125))));
            if (Math_fround(Math_abs($7_1)) < Math_fround(2147483648.0)) {
             $1_1 = ~~$7_1
            } else {
             $1_1 = -2147483648
            }
            $0_1 = $22($4_1, $0_1, $1_1) & 255;
            switch ($0_1 - 14 | 0) {
            case 0:
            case 4:
             break block147;
            default:
             break block148;
            };
           }
           $12_1 = HEAPF32[$4_1 + 400 >> 2];
           break block149;
          }
          HEAP32[$4_1 + 444 >> 2] = 0;
          $12($4_1, $5_1 + 8 | 0, Math_fround(HEAPF32[$4_1 + 396 >> 2] + Math_fround(HEAPF32[$4_1 + 404 >> 2] * Math_fround(.5))));
          $12_1 = HEAPF32[$4_1 + 400 >> 2];
          if (($0_1 | 0) != 18) {
           break block149
          }
          if (HEAP32[$4_1 + 436 >> 2] <= 0) {
           break block149
          }
          $13($4_1, 3, Math_fround(HEAPF32[$4_1 + 396 >> 2] + Math_fround(HEAPF32[$4_1 + 404 >> 2] * Math_fround(.5))), Math_fround($12_1 + HEAPF32[$4_1 + 408 >> 2]), 19, 14);
          HEAP32[$4_1 + 412 >> 2] = 0;
          HEAP32[$4_1 + 416 >> 2] = 0;
          HEAPF32[$4_1 + 396 >> 2] = HEAPF32[$4_1 + 496 >> 2];
          $12_1 = HEAPF32[$4_1 + 500 >> 2];
          HEAPF32[$4_1 + 400 >> 2] = $12_1;
         }
         if (Math_fround(Math_fround(Math_fround(HEAPU32[$4_1 + 528 >> 2]) * Math_fround(32.0)) + Math_fround(64.0)) < $12_1) {
          HEAP32[$4_1 + 412 >> 2] = 0;
          HEAP32[$4_1 + 416 >> 2] = 0;
          HEAPF32[$4_1 + 396 >> 2] = HEAPF32[$4_1 + 496 >> 2];
          $12_1 = HEAPF32[$4_1 + 500 >> 2];
          HEAPF32[$4_1 + 400 >> 2] = $12_1;
         }
         block150 : {
          if (HEAPU8[$4_1 + 661 | 0]) {
           break block150
          }
          $0_1 = HEAP32[$4_1 + 236 >> 2];
          if (!$0_1) {
           break block150
          }
          $9_1 = Math_imul($0_1, 12);
          $0_1 = HEAP32[$4_1 + 232 >> 2] + 8 | 0;
          $7_1 = Math_fround($12_1 + HEAPF32[$4_1 + 408 >> 2]);
          $10_1 = Math_fround(HEAPF32[$4_1 + 396 >> 2] + Math_fround(HEAPF32[$4_1 + 404 >> 2] * Math_fround(.5)));
          $12_1 = HEAPF32[$4_1 + 416 >> 2];
          while (1) {
           block152 : {
            $13_1 = HEAPF32[$0_1 - 4 >> 2];
            block151 : {
             if (!(Math_fround(Math_abs(Math_fround($10_1 - $13_1))) < Math_fround(22.0))) {
              break block151
             }
             $16_1 = HEAPF32[$0_1 >> 2];
             if (!(Math_fround(Math_abs(Math_fround($7_1 - $16_1))) < Math_fround(24.0))) {
              break block151
             }
             if ($12_1 >= Math_fround(-2.0)) {
              break block152
             }
            }
            $0_1 = $0_1 + 12 | 0;
            $9_1 = $9_1 - 12 | 0;
            if ($9_1) {
             continue
            }
            break block150;
           }
           break;
          };
          HEAP8[$4_1 + 516 | 0] = 0;
          HEAP8[$4_1 + 511 | 0] = 0;
          HEAP32[$4_1 + 416 >> 2] = -1049834291;
          $13($4_1, 0, $13_1, Math_fround($16_1 + Math_fround(-24.0)), 1, 14);
          HEAP32[$5_1 + 112 >> 2] = 6;
          HEAP32[$5_1 + 108 >> 2] = 1050942;
          HEAP32[$5_1 + 104 >> 2] = 1;
          HEAP32[$5_1 + 72 >> 2] = 6;
          HEAP32[$5_1 + 68 >> 2] = 1050936;
          HEAP32[$5_1 + 64 >> 2] = 0;
          HEAP32[$5_1 + 56 >> 2] = 0;
          HEAP32[$5_1 + 60 >> 2] = 2;
          $7($5_1 + 8 | 0, $5_1 + 56 | 0);
         }
         $6_1 = HEAP32[$4_1 + 200 >> 2];
         if ($6_1) {
          $9_1 = 0;
          $0_1 = 0;
          while (1) {
           block153 : {
            block154 : {
             block155 : {
              $1_1 = HEAP32[$4_1 + 200 >> 2];
              if ($1_1 >>> 0 > $0_1 >>> 0) {
               $1_1 = HEAP32[$4_1 + 196 >> 2] + $9_1 | 0;
               $7_1 = HEAPF32[$1_1 + 12 >> 2];
               if (!(Math_fround(Math_abs(Math_fround(Math_fround(HEAPF32[$4_1 + 396 >> 2] + Math_fround(HEAPF32[$4_1 + 404 >> 2] * Math_fround(.5))) - $7_1))) < Math_fround(30.0))) {
                break block153
               }
               $10_1 = HEAPF32[$1_1 + 16 >> 2];
               if (!(Math_fround(Math_abs(Math_fround(Math_fround(HEAPF32[$4_1 + 400 >> 2] + HEAPF32[$4_1 + 408 >> 2]) - $10_1))) < Math_fround(40.0))) {
                break block153
               }
               HEAP32[$4_1 + 564 >> 2] = $0_1;
               $11_1 = HEAP32[$4_1 + 436 >> 2];
               if (($11_1 | 0) >= HEAP32[$4_1 + 440 >> 2]) {
                break block154
               }
               if (!(__wasm_i64_urem(HEAP32[$4_1 + 88 >> 2], HEAP32[$4_1 + 92 >> 2], 40) | i64toi32_i32$HIGH_BITS)) {
                break block155
               }
               break block154;
              }
              $135($0_1, $1_1, 1050968);
              wasm2js_trap();
             }
             HEAP32[$4_1 + 436 >> 2] = $11_1 + 1;
            }
            $1_1 = $1_1 + 20 | 0;
            if (HEAPU8[$1_1 | 0]) {
             break block153
            }
            HEAP8[$1_1 | 0] = 1;
            $1_1 = HEAP32[$4_1 + 200 >> 2];
            if ($1_1 >>> 0 > $0_1 >>> 0) {
             $1_1 = HEAP32[$4_1 + 196 >> 2] + $9_1 | 0;
             $11_1 = HEAP32[$1_1 >> 2];
             $1_1 = HEAP32[$1_1 + 4 >> 2];
             HEAP32[$5_1 + 24 >> 2] = $11_1;
             HEAP32[$5_1 + 28 >> 2] = $1_1;
             HEAP32[$5_1 + 48 >> 2] = 1;
             HEAP32[$5_1 + 44 >> 2] = $5_1 + 24;
             $1_1 = $5_1 + 56 | 0;
             $121($1_1, 1050478, $5_1 + 44 | 0);
             $16($4_1, HEAP32[$5_1 + 60 >> 2], HEAP32[$5_1 + 64 >> 2], 240);
             $10($1_1, 1, 1);
             $13($4_1, 1, $7_1, Math_fround($10_1 + Math_fround(-30.0)), 1, 22);
             HEAP32[$4_1 + 572 >> 2] = HEAP32[$4_1 + 572 >> 2] + 300;
             HEAP32[$5_1 + 112 >> 2] = 7;
             HEAP32[$5_1 + 108 >> 2] = 1050959;
             HEAP32[$5_1 + 104 >> 2] = 1;
             HEAP32[$5_1 + 72 >> 2] = 10;
             HEAP32[$5_1 + 68 >> 2] = 1051e3;
             HEAP32[$5_1 + 64 >> 2] = 0;
             HEAP32[$5_1 + 56 >> 2] = 0;
             HEAP32[$5_1 + 60 >> 2] = 2;
             $7($5_1 + 8 | 0, $1_1);
             break block153;
            }
            $135($0_1, $1_1, 1050984);
            wasm2js_trap();
           }
           $9_1 = $9_1 + 24 | 0;
           $0_1 = $0_1 + 1 | 0;
           if (($6_1 | 0) != ($0_1 | 0)) {
            continue
           }
           break;
          };
         }
         $13_1 = HEAPF32[$4_1 + 404 >> 2];
         $10_1 = HEAPF32[$4_1 + 396 >> 2];
         block156 : {
          if (!HEAPU8[$4_1 + 659 | 0]) {
           $7_1 = Math_fround($10_1 + Math_fround($13_1 * Math_fround(.5)));
           $12_1 = HEAPF32[$4_1 + 408 >> 2];
           $20_1 = HEAPF32[$4_1 + 400 >> 2];
           break block156;
          }
          $12_1 = HEAPF32[$4_1 + 408 >> 2];
          $20_1 = HEAPF32[$4_1 + 400 >> 2];
          $7_1 = Math_fround($10_1 + Math_fround($13_1 * Math_fround(.5)));
          if (!(Math_fround(Math_abs(Math_fround($7_1 - HEAPF32[$4_1 + 556 >> 2]))) < Math_fround(36.0))) {
           break block156
          }
          if (!(Math_fround(Math_abs(Math_fround(Math_fround($20_1 + $12_1) - HEAPF32[$4_1 + 560 >> 2]))) < Math_fround(48.0))) {
           break block156
          }
          $9_1 = 0;
          HEAP32[$4_1 + 608 >> 2] = 0;
          HEAP8[$4_1 + 662 | 0] = 1;
          $0_1 = HEAP32[$4_1 >> 2];
          HEAP32[$4_1 >> 2] = 0;
          HEAP32[$4_1 + 572 >> 2] = (HEAP32[$4_1 + 572 >> 2] + (Math_imul(HEAP32[$4_1 + 552 >> 2], 1e3) + Math_imul(HEAP32[$4_1 + 628 >> 2], 500) | 0) | 0) + 5e3;
          block157 : {
           if (($0_1 | 0) != 1) {
            break block157
           }
           $0_1 = HEAP32[$4_1 + 4 >> 2];
           if ($0_1 >>> 0 >= HEAPU32[$4_1 + 272 >> 2]) {
            break block157
           }
           $0_1 = HEAP32[$4_1 + 268 >> 2] + Math_imul($0_1, 52) | 0;
           if (HEAPU8[$0_1 + 48 | 0] != 1) {
            break block157
           }
           HEAP8[$0_1 + 48 | 0] = 0;
           HEAP32[$0_1 + 40 >> 2] = 0;
           HEAP32[$0_1 + 44 >> 2] = 90;
          }
          HEAP32[$5_1 + 112 >> 2] = 7;
          HEAP32[$5_1 + 108 >> 2] = 1050959;
          HEAP32[$5_1 + 104 >> 2] = 1;
          HEAP32[$5_1 + 72 >> 2] = 11;
          HEAP32[$5_1 + 68 >> 2] = 1050948;
          HEAP32[$5_1 + 64 >> 2] = 0;
          HEAP32[$5_1 + 56 >> 2] = 0;
          HEAP32[$5_1 + 60 >> 2] = 2;
          $7($5_1 + 8 | 0, $5_1 + 56 | 0);
          $11_1 = HEAP32[$4_1 + 552 >> 2];
          $8_1 = HEAP32[$4_1 + 568 >> 2];
          $14_1 = HEAP32[$4_1 + 572 >> 2];
          $15_1 = HEAP32[$4_1 + 520 >> 2];
          $1_1 = HEAP32[$4_1 + 140 >> 2];
          if ($1_1) {
           $6_1 = HEAP32[$4_1 + 136 >> 2];
           $0_1 = 0;
           while (1) {
            $9_1 = (HEAPU8[$0_1 + $6_1 | 0] != 0) + $9_1 | 0;
            $0_1 = $0_1 + 1 | 0;
            if (($1_1 | 0) != ($0_1 | 0)) {
             continue
            }
            break;
           };
           $9_1 = (Math_imul($9_1, 100) >>> 0) / ($1_1 >>> 0) | 0;
          }
          $17_1 = HEAP32[$4_1 + 632 >> 2];
          $21_1 = HEAP32[$4_1 + 628 >> 2];
          $0_1 = HEAP32[$4_1 + 88 >> 2];
          $23_1 = HEAP32[$4_1 + 92 >> 2];
          $6_1 = HEAP32[$5_1 + 16 >> 2];
          if (($6_1 | 0) == HEAP32[$5_1 + 8 >> 2]) {
           $14($5_1 + 8 | 0)
          }
          $1_1 = HEAP32[$5_1 + 12 >> 2] + Math_imul($6_1, 40) | 0;
          HEAP32[$1_1 + 32 >> 2] = $0_1;
          HEAP32[$1_1 + 36 >> 2] = $23_1;
          HEAP32[$1_1 + 28 >> 2] = $17_1;
          HEAP32[$1_1 + 24 >> 2] = $21_1;
          HEAP32[$1_1 + 20 >> 2] = $9_1;
          HEAP32[$1_1 + 16 >> 2] = $11_1;
          HEAP32[$1_1 + 12 >> 2] = $8_1;
          HEAP32[$1_1 + 8 >> 2] = $14_1;
          HEAP32[$1_1 + 4 >> 2] = $15_1;
          HEAP32[$1_1 >> 2] = 2;
          HEAP32[$5_1 + 16 >> 2] = $6_1 + 1;
          break block158;
         }
         $16_1 = Math_fround($20_1 + Math_fround(-6.0));
         $19_1 = Math_fround($10_1 + Math_fround(-6.0));
         $26_1 = Math_fround(Math_fround($20_1 + $12_1) + Math_fround(6.0));
         $13_1 = Math_fround(Math_fround($10_1 + $13_1) + Math_fround(6.0));
         $6_1 = HEAP32[$4_1 + 176 >> 2];
         block159 : {
          if (!$6_1) {
           break block159
          }
          $20_1 = Math_fround($20_1 + Math_fround($12_1 * Math_fround(.5)));
          $15_1 = $4_1 + 548 | 0;
          $17_1 = $4_1 + 552 | 0;
          $8_1 = $4_1 + 360 | 0;
          $21_1 = HEAP8[$4_1 + 655 | 0] & 1;
          $11_1 = 0;
          $0_1 = 0;
          while (1) {
           $9_1 = Math_imul($0_1, 28);
           block180 : {
            while (1) {
             block177 : {
              block160 : {
               block179 : {
                block164 : {
                 $1_1 = HEAP32[$4_1 + 176 >> 2];
                 if ($1_1 >>> 0 > $0_1 >>> 0) {
                  $1_1 = HEAP32[$4_1 + 172 >> 2] + $9_1 | 0;
                  $24_1 = $1_1 + 25 | 0;
                  if (!HEAPU8[$24_1 | 0]) {
                   $10_1 = HEAPF32[$1_1 + 8 >> 2];
                   $12_1 = HEAPF32[$1_1 + 4 >> 2];
                   $14_1 = $10_1 <= $26_1 & ($12_1 >= $19_1 & $10_1 >= $16_1 & $12_1 <= $13_1);
                   block163 : {
                    block162 : {
                     block161 : {
                      $1_1 = HEAPU8[$1_1 + 24 | 0];
                      if (!($21_1 & $1_1 >>> 0 <= 1)) {
                       if (!$14_1) {
                        break block160
                       }
                       switch ($1_1 - 2 | 0) {
                       case 0:
                        break block161;
                       case 1:
                        break block162;
                       default:
                        break block163;
                       };
                      }
                      if ($14_1 | $154(Math_fround($12_1 - $7_1), Math_fround($10_1 - $20_1)) < Math_fround(76.0)) {
                       break block163
                      }
                      break block160;
                     }
                     if (HEAP32[$4_1 + 436 >> 2] < HEAP32[$4_1 + 440 >> 2]) {
                      break block163
                     }
                     break block160;
                    }
                    if (HEAP32[$4_1 + 460 >> 2] >= HEAP32[$4_1 + 464 >> 2]) {
                     break block160
                    }
                   }
                   HEAP8[$24_1 | 0] = 1;
                   $14_1 = HEAP32[$4_1 + 176 >> 2];
                   if ($14_1 >>> 0 <= $0_1 >>> 0) {
                    break block164
                   }
                   $9_1 = HEAP32[$4_1 + 172 >> 2] + $9_1 | 0;
                   HEAP32[$9_1 + 16 >> 2] = HEAP32[$9_1 + 12 >> 2];
                   $9_1 = HEAP32[$4_1 + 368 >> 2];
                   if (($9_1 | 0) == HEAP32[$4_1 + 360 >> 2]) {
                    $32($8_1)
                   }
                   HEAP32[$4_1 + 368 >> 2] = $9_1 + 1;
                   HEAP32[HEAP32[$4_1 + 364 >> 2] + ($9_1 << 2) >> 2] = $0_1;
                   block178 : {
                    block175 : {
                     switch ($1_1 - 1 | 0) {
                     default:
                      HEAP32[$4_1 + 568 >> 2] = HEAP32[$4_1 + 568 >> 2] + 1;
                      HEAP32[$4_1 + 572 >> 2] = HEAP32[$4_1 + 572 >> 2] + 10;
                      $13($4_1, 1, $12_1, $10_1, 5, 4);
                      $1_1 = HEAP32[$5_1 + 16 >> 2];
                      if (($1_1 | 0) == HEAP32[$5_1 + 8 >> 2]) {
                       $14($5_1 + 8 | 0)
                      }
                      $9_1 = HEAP32[$5_1 + 12 >> 2] + Math_imul($1_1, 40) | 0;
                      HEAP32[$9_1 + 8 >> 2] = 4;
                      HEAP32[$9_1 + 4 >> 2] = 1052544;
                      HEAP32[$9_1 >> 2] = 0;
                      HEAP32[$5_1 + 16 >> 2] = $1_1 + 1;
                      break block177;
                     case 0:
                      HEAP32[$4_1 + 568 >> 2] = HEAP32[$4_1 + 568 >> 2] + 5;
                      HEAP32[$4_1 + 572 >> 2] = HEAP32[$4_1 + 572 >> 2] + 100;
                      $25($4_1, $12_1, Math_fround($10_1 + Math_fround(-12.0)), 1052548, 6, 5);
                      $13($4_1, 1, $12_1, $10_1, 13, 12);
                      HEAP32[$5_1 + 112 >> 2] = 5;
                      HEAP32[$5_1 + 108 >> 2] = 1051168;
                      HEAP32[$5_1 + 104 >> 2] = 1;
                      HEAP32[$5_1 + 72 >> 2] = 3;
                      HEAP32[$5_1 + 68 >> 2] = 1051820;
                      HEAP32[$5_1 + 64 >> 2] = 0;
                      HEAP32[$5_1 + 56 >> 2] = 0;
                      HEAP32[$5_1 + 60 >> 2] = 2;
                      $7($5_1 + 8 | 0, $5_1 + 56 | 0);
                      break block177;
                     case 1:
                      $1_1 = HEAP32[$4_1 + 440 >> 2];
                      $9_1 = HEAP32[$4_1 + 436 >> 2] + 2 | 0;
                      HEAP32[$4_1 + 436 >> 2] = ($1_1 | 0) < ($9_1 | 0) ? $1_1 : $9_1;
                      $25($4_1, $12_1, Math_fround($10_1 + Math_fround(-10.0)), 1052554, 4, 3);
                      $1_1 = HEAP32[$5_1 + 16 >> 2];
                      if (($1_1 | 0) == HEAP32[$5_1 + 8 >> 2]) {
                       $14($5_1 + 8 | 0)
                      }
                      $9_1 = HEAP32[$5_1 + 12 >> 2] + Math_imul($1_1, 40) | 0;
                      HEAP32[$9_1 + 8 >> 2] = 5;
                      HEAP32[$9_1 + 4 >> 2] = 1052558;
                      HEAP32[$9_1 >> 2] = 0;
                      HEAP32[$5_1 + 16 >> 2] = $1_1 + 1;
                      break block177;
                     case 2:
                      $1_1 = HEAP32[$4_1 + 464 >> 2];
                      $9_1 = HEAP32[$4_1 + 460 >> 2] + 2 | 0;
                      HEAP32[$4_1 + 460 >> 2] = ($1_1 | 0) < ($9_1 | 0) ? $1_1 : $9_1;
                      $25($4_1, $12_1, Math_fround($10_1 + Math_fround(-10.0)), 1052563, 11, 17);
                      $1_1 = HEAP32[$5_1 + 16 >> 2];
                      if (($1_1 | 0) == HEAP32[$5_1 + 8 >> 2]) {
                       $14($5_1 + 8 | 0)
                      }
                      $9_1 = HEAP32[$5_1 + 12 >> 2] + Math_imul($1_1, 40) | 0;
                      HEAP32[$9_1 + 8 >> 2] = 15;
                      HEAP32[$9_1 + 4 >> 2] = 1052574;
                      HEAP32[$9_1 >> 2] = 0;
                      HEAP32[$5_1 + 16 >> 2] = $1_1 + 1;
                      break block177;
                     case 3:
                      HEAP32[$4_1 + 552 >> 2] = HEAP32[$4_1 + 552 >> 2] + 1;
                      HEAP32[$4_1 + 572 >> 2] = HEAP32[$4_1 + 572 >> 2] + 1500;
                      HEAP32[$5_1 + 68 >> 2] = 2;
                      HEAP32[$5_1 + 64 >> 2] = $15_1;
                      HEAP32[$5_1 + 60 >> 2] = 2;
                      HEAP32[$5_1 + 56 >> 2] = $17_1;
                      $1_1 = $5_1 + 44 | 0;
                      $9_1 = $5_1 + 56 | 0;
                      $121($1_1, 1048584, $9_1);
                      $25($4_1, $12_1, Math_fround($10_1 + Math_fround(-14.0)), HEAP32[$5_1 + 48 >> 2], HEAP32[$5_1 + 52 >> 2], 2);
                      $13($4_1, 1, $12_1, $10_1, 2, 24);
                      HEAP32[$5_1 + 112 >> 2] = 7;
                      HEAP32[$5_1 + 108 >> 2] = 1050959;
                      HEAP32[$5_1 + 104 >> 2] = 1;
                      HEAP32[$5_1 + 72 >> 2] = 8;
                      HEAP32[$5_1 + 68 >> 2] = 1052420;
                      HEAP32[$5_1 + 64 >> 2] = 0;
                      HEAP32[$5_1 + 56 >> 2] = 0;
                      HEAP32[$5_1 + 60 >> 2] = 2;
                      $7($5_1 + 8 | 0, $9_1);
                      $10($1_1, 1, 1);
                      break block177;
                     case 4:
                      $1_1 = HEAP32[$4_1 + 440 >> 2] + 1 | 0;
                      $1_1 = ($1_1 | 0) >= 12 ? 12 : $1_1;
                      HEAP32[$4_1 + 436 >> 2] = $1_1;
                      HEAP32[$4_1 + 440 >> 2] = $1_1;
                      $25($4_1, $12_1, Math_fround($10_1 + Math_fround(-14.0)), 1052216, 17, 3);
                      HEAP32[$5_1 + 112 >> 2] = 7;
                      HEAP32[$5_1 + 108 >> 2] = 1050959;
                      HEAP32[$5_1 + 104 >> 2] = 1;
                      HEAP32[$5_1 + 72 >> 2] = 6;
                      HEAP32[$5_1 + 68 >> 2] = 1052589;
                      HEAP32[$5_1 + 64 >> 2] = 0;
                      HEAP32[$5_1 + 56 >> 2] = 0;
                      HEAP32[$5_1 + 60 >> 2] = 2;
                      $7($5_1 + 8 | 0, $5_1 + 56 | 0);
                      break block177;
                     case 5:
                      HEAP8[$4_1 + 648 | 0] = 1;
                      $23_1 = 51;
                      $11_1 = 1052595;
                      break block178;
                     case 6:
                      HEAP8[$4_1 + 649 | 0] = 1;
                      $23_1 = 52;
                      $11_1 = 1052646;
                      break block178;
                     case 7:
                      HEAP8[$4_1 + 509 | 0] = 2;
                      HEAP8[$4_1 + 650 | 0] = 1;
                      $23_1 = 65;
                      $11_1 = 1052698;
                      break block178;
                     case 8:
                      HEAP8[$4_1 + 509 | 0] = 3;
                      HEAP8[$4_1 + 651 | 0] = 1;
                      $23_1 = 51;
                      $11_1 = 1052763;
                      break block178;
                     case 9:
                      HEAP8[$4_1 + 652 | 0] = 1;
                      HEAP32[$4_1 + 448 >> 2] = 2400;
                      HEAP32[$4_1 + 452 >> 2] = 2400;
                      $23_1 = 47;
                      $11_1 = 1052814;
                      break block178;
                     case 10:
                      break block175;
                     };
                    }
                    HEAP8[$4_1 + 653 | 0] = 1;
                    $23_1 = 53;
                    $11_1 = 1052861;
                   }
                   HEAP32[$4_1 + 572 >> 2] = HEAP32[$4_1 + 572 >> 2] + 1e3;
                   $1_1 = HEAP32[$4_1 + 440 >> 2] + 1 | 0;
                   $1_1 = ($1_1 | 0) >= 12 ? 12 : $1_1;
                   HEAP32[$4_1 + 436 >> 2] = $1_1;
                   HEAP32[$4_1 + 440 >> 2] = $1_1;
                   $13($4_1, 1, $12_1, $10_1, 1, 24);
                   HEAP32[$5_1 + 112 >> 2] = 7;
                   HEAP32[$5_1 + 108 >> 2] = 1050959;
                   HEAP32[$5_1 + 104 >> 2] = 1;
                   HEAP32[$5_1 + 72 >> 2] = 7;
                   HEAP32[$5_1 + 68 >> 2] = 1052914;
                   HEAP32[$5_1 + 64 >> 2] = 0;
                   HEAP32[$5_1 + 56 >> 2] = 0;
                   HEAP32[$5_1 + 60 >> 2] = 2;
                   $7($5_1 + 8 | 0, $5_1 + 56 | 0);
                   break block177;
                  }
                  if (HEAP32[$1_1 + 12 >> 2] <= 0) {
                   break block160
                  }
                  $1_1 = $1_1 + 16 | 0;
                  HEAP32[$1_1 >> 2] = HEAP32[$1_1 >> 2] - 1;
                  $1_1 = HEAP32[$4_1 + 176 >> 2];
                  if ($1_1 >>> 0 <= $0_1 >>> 0) {
                   break block179
                  }
                  $1_1 = HEAP32[$4_1 + 172 >> 2] + $9_1 | 0;
                  if (HEAP32[$1_1 + 16 >> 2] > 0) {
                   break block160
                  }
                  HEAP8[$1_1 + 25 | 0] = 0;
                  $1_1 = HEAP32[$4_1 + 368 >> 2];
                  if (($1_1 | 0) == HEAP32[$4_1 + 360 >> 2]) {
                   $32($8_1)
                  }
                  HEAP32[$4_1 + 368 >> 2] = $1_1 + 1;
                  HEAP32[HEAP32[$4_1 + 364 >> 2] + ($1_1 << 2) >> 2] = $0_1;
                  break block160;
                 }
                 $135($0_1, $1_1, 1052512);
                 wasm2js_trap();
                }
                $135($0_1, $14_1, 1052528);
                wasm2js_trap();
               }
               $135($0_1, $1_1, 1052924);
               wasm2js_trap();
              }
              $9_1 = $9_1 + 28 | 0;
              $0_1 = $0_1 + 1 | 0;
              if ($6_1 >>> 0 > $0_1 >>> 0) {
               continue
              }
              break block180;
             }
             break;
            };
            $0_1 = $0_1 + 1 | 0;
            if ($6_1 >>> 0 > $0_1 >>> 0) {
             continue
            }
           }
           break;
          };
          if (!$11_1) {
           break block159
          }
          $16($4_1, $11_1, $23_1, 320);
         }
         $12_1 = Math_fround($26_1 + Math_fround(4.0));
         $16_1 = Math_fround($16_1 + Math_fround(-4.0));
         $13_1 = Math_fround($13_1 + Math_fround(4.0));
         $19_1 = Math_fround($19_1 + Math_fround(-4.0));
         $6_1 = HEAP32[$4_1 + 188 >> 2];
         $11_1 = $6_1;
         $0_1 = 0;
         $23_1 = 0;
         block235 : {
          block245 : {
           block237 : {
            block251 : {
             block249 : {
              block246 : {
               block243 : {
                block182 : {
                 while (1) {
                  $8_1 = HEAP32[$4_1 + 184 >> 2] - 12 | 0;
                  block181 : {
                   while (1) {
                    $14_1 = $0_1 >>> 0 > $6_1 >>> 0 ? $0_1 : $6_1;
                    $9_1 = $8_1 + Math_imul($0_1, 24) | 0;
                    $15_1 = $0_1 >>> 0 > $11_1 >>> 0 ? $0_1 : $11_1;
                    $17_1 = $15_1 + 1 | 0;
                    while (1) {
                     if (($0_1 | 0) == ($14_1 | 0)) {
                      break block181
                     }
                     $0_1 = $0_1 + 1 | 0;
                     if (($17_1 | 0) == ($0_1 | 0)) {
                      break block182
                     }
                     $21_1 = $9_1 + 32 | 0;
                     $1_1 = $9_1 + 24 | 0;
                     $9_1 = $1_1;
                     if (HEAPU8[$21_1 | 0]) {
                      continue
                     }
                     break;
                    };
                    $7_1 = HEAPF32[$1_1 + 4 >> 2];
                    if (!($7_1 <= $12_1)) {
                     continue
                    }
                    $10_1 = HEAPF32[$1_1 >> 2];
                    if (!($10_1 >= $19_1)) {
                     continue
                    }
                    if (!($10_1 <= $13_1)) {
                     continue
                    }
                    if (!($7_1 >= $16_1)) {
                     continue
                    }
                    break;
                   };
                   $23_1 = 1;
                   HEAP8[$1_1 + 8 | 0] = 1;
                   HEAP32[$4_1 + 572 >> 2] = HEAP32[$4_1 + 572 >> 2] + 2e3;
                   $13($4_1, 1, $10_1, $7_1, 1, 28);
                   $13($4_1, 4, $10_1, $7_1, 12, 16);
                   HEAP32[$5_1 + 112 >> 2] = 7;
                   HEAP32[$5_1 + 108 >> 2] = 1050959;
                   HEAP32[$5_1 + 104 >> 2] = 1;
                   HEAP32[$5_1 + 72 >> 2] = 8;
                   HEAP32[$5_1 + 68 >> 2] = 1052114;
                   HEAP32[$5_1 + 64 >> 2] = 0;
                   HEAP32[$5_1 + 56 >> 2] = 0;
                   HEAP32[$5_1 + 60 >> 2] = 2;
                   $7($5_1 + 8 | 0, $5_1 + 56 | 0);
                   $11_1 = HEAP32[$4_1 + 188 >> 2];
                   continue;
                  }
                  break;
                 };
                 if ($23_1 & 1) {
                  $33($4_1, $5_1 + 8 | 0)
                 }
                 block183 : {
                  block185 : {
                   $6_1 = HEAP32[$4_1 + 248 >> 2];
                   if ($6_1) {
                    $9_1 = 0;
                    $0_1 = 0;
                    while (1) {
                     $1_1 = HEAP32[$4_1 + 248 >> 2];
                     if ($1_1 >>> 0 <= $0_1 >>> 0) {
                      break block183
                     }
                     $1_1 = HEAP32[$4_1 + 244 >> 2] + $9_1 | 0;
                     $11_1 = $1_1 + 20 | 0;
                     block184 : {
                      if (HEAPU8[$11_1 | 0]) {
                       break block184
                      }
                      $7_1 = HEAPF32[$1_1 + 12 >> 2];
                      if (!(Math_fround(Math_abs(Math_fround(Math_fround(HEAPF32[$4_1 + 396 >> 2] + Math_fround(HEAPF32[$4_1 + 404 >> 2] * Math_fround(.5))) - $7_1))) < Math_fround(26.0))) {
                       break block184
                      }
                      $10_1 = HEAPF32[$1_1 + 16 >> 2];
                      if (!(Math_fround(Math_abs(Math_fround(Math_fround(HEAPF32[$4_1 + 400 >> 2] + HEAPF32[$4_1 + 408 >> 2]) - $10_1))) < Math_fround(30.0))) {
                       break block184
                      }
                      HEAP8[$11_1 | 0] = 1;
                      HEAP32[$4_1 + 632 >> 2] = HEAP32[$4_1 + 632 >> 2] + 1;
                      HEAP32[$4_1 + 572 >> 2] = HEAP32[$4_1 + 572 >> 2] + 400;
                      $12_1 = Math_fround($10_1 + Math_fround(-16.0));
                      $13($4_1, 1, $7_1, $12_1, 2, 22);
                      $1_1 = HEAP32[$4_1 + 248 >> 2];
                      if ($1_1 >>> 0 <= $0_1 >>> 0) {
                       break block185
                      }
                      block189 : {
                       block187 : {
                        block186 : {
                         block188 : {
                          $1_1 = HEAP32[$4_1 + 244 >> 2] + $9_1 | 0;
                          switch (HEAP32[$1_1 >> 2] - 1 | 0) {
                          case 0:
                           break block186;
                          case 1:
                           break block187;
                          default:
                           break block188;
                          };
                         }
                         $1_1 = HEAP32[$1_1 + 4 >> 2];
                         HEAP32[$5_1 + 24 >> 2] = $1_1;
                         HEAP32[$4_1 + 568 >> 2] = $1_1 + HEAP32[$4_1 + 568 >> 2];
                         HEAP32[$4_1 + 572 >> 2] = HEAP32[$4_1 + 572 >> 2] + Math_imul($1_1, 10);
                         HEAP32[$5_1 + 48 >> 2] = 2;
                         HEAP32[$5_1 + 44 >> 2] = $5_1 + 24;
                         $11_1 = $5_1 + 56 | 0;
                         $121($11_1, 1049098, $5_1 + 44 | 0);
                         $25($4_1, $7_1, Math_fround($10_1 + Math_fround(-34.0)), HEAP32[$5_1 + 60 >> 2], HEAP32[$5_1 + 64 >> 2], 5);
                         $10($11_1, 1, 1);
                         $1_1 = ($1_1 | 0) <= 6 ? 6 : $1_1;
                         $13($4_1, 0, $7_1, $12_1, 5, ($1_1 | 0) >= 24 ? 24 : $1_1);
                         break block189;
                        }
                        $1_1 = HEAP32[$4_1 + 440 >> 2] + 1 | 0;
                        $1_1 = ($1_1 | 0) >= 12 ? 12 : $1_1;
                        HEAP32[$4_1 + 436 >> 2] = $1_1;
                        HEAP32[$4_1 + 440 >> 2] = $1_1;
                        $25($4_1, $7_1, Math_fround($10_1 + Math_fround(-34.0)), 1052216, 17, 3);
                        $16($4_1, 1052233, 42, 220);
                        break block189;
                       }
                       $1_1 = HEAP32[$1_1 + 4 >> 2];
                       HEAP32[$5_1 + 24 >> 2] = $1_1;
                       $11_1 = HEAP32[$4_1 + 464 >> 2];
                       $1_1 = $1_1 + HEAP32[$4_1 + 460 >> 2] | 0;
                       HEAP32[$4_1 + 460 >> 2] = ($1_1 | 0) > ($11_1 | 0) ? $11_1 : $1_1;
                       HEAP32[$5_1 + 48 >> 2] = 2;
                       HEAP32[$5_1 + 44 >> 2] = $5_1 + 24;
                       $1_1 = $5_1 + 56 | 0;
                       $121($1_1, 1050530, $5_1 + 44 | 0);
                       $25($4_1, $7_1, Math_fround($10_1 + Math_fround(-34.0)), HEAP32[$5_1 + 60 >> 2], HEAP32[$5_1 + 64 >> 2], 17);
                       $10($1_1, 1, 1);
                      }
                      HEAP32[$5_1 + 112 >> 2] = 7;
                      HEAP32[$5_1 + 108 >> 2] = 1050959;
                      HEAP32[$5_1 + 104 >> 2] = 1;
                      HEAP32[$5_1 + 72 >> 2] = 5;
                      HEAP32[$5_1 + 68 >> 2] = 1052275;
                      HEAP32[$5_1 + 64 >> 2] = 0;
                      HEAP32[$5_1 + 56 >> 2] = 0;
                      HEAP32[$5_1 + 60 >> 2] = 2;
                      $7($5_1 + 8 | 0, $5_1 + 56 | 0);
                     }
                     $9_1 = $9_1 + 24 | 0;
                     $0_1 = $0_1 + 1 | 0;
                     if (($6_1 | 0) != ($0_1 | 0)) {
                      continue
                     }
                     break;
                    };
                   }
                   $7_1 = Math_fround(HEAPF32[$4_1 + 400 >> 2] + Math_fround(HEAPF32[$4_1 + 408 >> 2] * Math_fround(.5)));
                   $12_1 = Math_fround(HEAPF32[$4_1 + 396 >> 2] + Math_fround(HEAPF32[$4_1 + 404 >> 2] * Math_fround(.5)));
                   block190 : {
                    $6_1 = HEAP32[$4_1 + 284 >> 2];
                    if ($6_1) {
                     $11_1 = $4_1 + 628 | 0;
                     $9_1 = 0;
                     $0_1 = 0;
                     while (1) {
                      $1_1 = HEAP32[$4_1 + 284 >> 2];
                      if ($1_1 >>> 0 <= $0_1 >>> 0) {
                       break block190
                      }
                      $1_1 = HEAP32[$4_1 + 280 >> 2] + $9_1 | 0;
                      $8_1 = $1_1 + 16 | 0;
                      block191 : {
                       if (HEAPU8[$8_1 | 0]) {
                        break block191
                       }
                       $10_1 = HEAPF32[$1_1 >> 2];
                       if ($10_1 > $12_1) {
                        break block191
                       }
                       if (Math_fround($10_1 + HEAPF32[$1_1 + 8 >> 2]) < $12_1) {
                        break block191
                       }
                       $10_1 = HEAPF32[$1_1 + 4 >> 2];
                       if ($10_1 > $7_1) {
                        break block191
                       }
                       if (Math_fround($10_1 + HEAPF32[$1_1 + 12 >> 2]) < $7_1) {
                        break block191
                       }
                       HEAP8[$8_1 | 0] = 1;
                       HEAP32[$4_1 + 628 >> 2] = HEAP32[$4_1 + 628 >> 2] + 1;
                       HEAP32[$4_1 + 572 >> 2] = HEAP32[$4_1 + 572 >> 2] + 1e3;
                       HEAP32[$5_1 + 24 >> 2] = HEAP32[$4_1 + 284 >> 2];
                       HEAP32[$5_1 + 68 >> 2] = 3;
                       HEAP32[$5_1 + 60 >> 2] = 2;
                       HEAP32[$5_1 + 56 >> 2] = $11_1;
                       HEAP32[$5_1 + 64 >> 2] = $5_1 + 24;
                       $1_1 = $5_1 + 44 | 0;
                       $8_1 = $5_1 + 56 | 0;
                       $121($1_1, 1050604, $8_1);
                       $16($4_1, HEAP32[$5_1 + 48 >> 2], HEAP32[$5_1 + 52 >> 2], 240);
                       $10($1_1, 1, 1);
                       $13($4_1, 1, $12_1, $7_1, 13, 20);
                       HEAP32[$5_1 + 112 >> 2] = 7;
                       HEAP32[$5_1 + 108 >> 2] = 1050959;
                       HEAP32[$5_1 + 104 >> 2] = 1;
                       HEAP32[$5_1 + 72 >> 2] = 6;
                       HEAP32[$5_1 + 68 >> 2] = 1052448;
                       HEAP32[$5_1 + 64 >> 2] = 0;
                       HEAP32[$5_1 + 56 >> 2] = 0;
                       HEAP32[$5_1 + 60 >> 2] = 2;
                       $7($5_1 + 8 | 0, $8_1);
                      }
                      $9_1 = $9_1 + 20 | 0;
                      $0_1 = $0_1 + 1 | 0;
                      if (($6_1 | 0) != ($0_1 | 0)) {
                       continue
                      }
                      break;
                     };
                     $12_1 = Math_fround(HEAPF32[$4_1 + 396 >> 2] + Math_fround(HEAPF32[$4_1 + 404 >> 2] * Math_fround(.5)));
                     $7_1 = Math_fround(HEAPF32[$4_1 + 400 >> 2] + Math_fround(HEAPF32[$4_1 + 408 >> 2] * Math_fround(.5)));
                    }
                    $21_1 = HEAP32[$4_1 + 272 >> 2];
                    if ($21_1) {
                     $29_1 = $4_1 + 548 | 0;
                     $33_1 = $4_1 + 552 | 0;
                     $11_1 = 0;
                     while (1) {
                      block194 : {
                       block200 : {
                        block199 : {
                         block192 : {
                          $0_1 = HEAP32[$4_1 + 272 >> 2];
                          if ($11_1 >>> 0 < $0_1 >>> 0) {
                           $14_1 = Math_imul($11_1, 52);
                           $1_1 = $14_1 + HEAP32[$4_1 + 268 >> 2] | 0;
                           $6_1 = HEAP32[$1_1 + 44 >> 2];
                           if (($6_1 | 0) > 0) {
                            HEAP32[$1_1 + 44 >> 2] = $6_1 - 1;
                            $0_1 = HEAP32[$4_1 + 272 >> 2];
                           }
                           if ($0_1 >>> 0 <= $11_1 >>> 0) {
                            break block192
                           }
                           block198 : {
                            block197 : {
                             block195 : {
                              block193 : {
                               $8_1 = $14_1 + HEAP32[$4_1 + 268 >> 2] | 0;
                               switch (HEAPU8[$8_1 + 48 | 0] - 1 | 0) {
                               case 0:
                                break block193;
                               case 1:
                                break block194;
                               default:
                                break block195;
                               };
                              }
                              $15_1 = HEAP32[$8_1 + 36 >> 2] - 1 | 0;
                              HEAP32[$8_1 + 36 >> 2] = $15_1;
                              $24_1 = 0;
                              HEAP32[$5_1 + 32 >> 2] = 0;
                              HEAP32[$5_1 + 24 >> 2] = 0;
                              HEAP32[$5_1 + 28 >> 2] = 4;
                              $1_1 = 0;
                              $0_1 = 0;
                              $6_1 = HEAP32[$8_1 + 8 >> 2];
                              if ($6_1) {
                               $9_1 = HEAP32[$8_1 + 4 >> 2];
                               $6_1 = $9_1 + ($6_1 << 3) | 0;
                               $23_1 = 4;
                               while (1) {
                                $15_1 = HEAP32[$8_1 + 40 >> 2];
                                $17_1 = 1 << $0_1;
                                block196 : {
                                 if ($15_1 & $17_1) {
                                  break block196
                                 }
                                 $10_1 = HEAPF32[$9_1 >> 2];
                                 if (!(Math_fround(Math_abs(Math_fround($10_1 - $12_1))) < Math_fround(30.0))) {
                                  break block196
                                 }
                                 $13_1 = HEAPF32[$9_1 + 4 >> 2];
                                 if (!(Math_fround(Math_abs(Math_fround($13_1 - $7_1))) < Math_fround(34.0))) {
                                  break block196
                                 }
                                 HEAP32[$8_1 + 40 >> 2] = $15_1 | $17_1;
                                 if (HEAP32[$5_1 + 24 >> 2] == ($1_1 | 0)) {
                                  $34($5_1 + 24 | 0);
                                  $23_1 = HEAP32[$5_1 + 28 >> 2];
                                 }
                                 $15_1 = ($1_1 << 3) + $23_1 | 0;
                                 HEAPF32[$15_1 + 4 >> 2] = $13_1;
                                 HEAPF32[$15_1 >> 2] = $10_1;
                                 $1_1 = $1_1 + 1 | 0;
                                 HEAP32[$5_1 + 32 >> 2] = $1_1;
                                }
                                $0_1 = $0_1 + 1 | 0;
                                $9_1 = $9_1 + 8 | 0;
                                if (($6_1 | 0) != ($9_1 | 0)) {
                                 continue
                                }
                                break;
                               };
                               $15_1 = HEAP32[$8_1 + 36 >> 2];
                               $0_1 = HEAP32[$8_1 + 8 >> 2];
                              }
                              $8_1 = HEAP32[$8_1 + 40 >> 2];
                              if ($15_1 - 1 >>> 0 <= 299) {
                               $24_1 = !((($15_1 & 65535) >>> 0) % 60 | 0)
                              }
                              $23_1 = -1 << $0_1;
                              $6_1 = HEAP32[$5_1 + 28 >> 2];
                              $32_1 = HEAP32[$5_1 + 24 >> 2];
                              if ($1_1) {
                               $34_1 = $6_1 + ($1_1 << 3) | 0;
                               $9_1 = HEAP32[$5_1 + 16 >> 2];
                               $17_1 = Math_imul($9_1, 40);
                               $0_1 = $6_1;
                               while (1) {
                                $13($4_1, 4, HEAPF32[$0_1 >> 2], HEAPF32[$0_1 + 4 >> 2], 1, 14);
                                HEAP32[$4_1 + 572 >> 2] = HEAP32[$4_1 + 572 >> 2] + 100;
                                if (HEAP32[$5_1 + 8 >> 2] == ($9_1 | 0)) {
                                 $14($5_1 + 8 | 0)
                                }
                                $1_1 = HEAP32[$5_1 + 12 >> 2] + $17_1 | 0;
                                HEAP32[$1_1 >> 2] = 0;
                                HEAP32[$1_1 + 8 >> 2] = 4;
                                HEAP32[$1_1 + 4 >> 2] = 1052428;
                                $9_1 = $9_1 + 1 | 0;
                                HEAP32[$5_1 + 16 >> 2] = $9_1;
                                $17_1 = $17_1 + 40 | 0;
                                $0_1 = $0_1 + 8 | 0;
                                if (($34_1 | 0) != ($0_1 | 0)) {
                                 continue
                                }
                                break;
                               };
                              }
                              HEAP32[$5_1 + 60 >> 2] = $6_1;
                              HEAP32[$5_1 + 56 >> 2] = $32_1;
                              $10($5_1 + 56 | 0, 4, 8);
                              if (($8_1 ^ $23_1) == -1) {
                               break block197
                              }
                              if (($15_1 | 0) <= 0) {
                               break block198
                              }
                              if (!$24_1) {
                               break block194
                              }
                              $0_1 = HEAP32[$5_1 + 16 >> 2];
                              if (($0_1 | 0) == HEAP32[$5_1 + 8 >> 2]) {
                               $14($5_1 + 8 | 0)
                              }
                              $1_1 = HEAP32[$5_1 + 12 >> 2] + Math_imul($0_1, 40) | 0;
                              HEAP32[$1_1 + 8 >> 2] = 5;
                              HEAP32[$1_1 + 4 >> 2] = 1052322;
                              HEAP32[$1_1 >> 2] = 0;
                              HEAP32[$5_1 + 16 >> 2] = $0_1 + 1;
                              break block194;
                             }
                             if (HEAP32[$4_1 >> 2]) {
                              break block194
                             }
                             if (HEAP32[$8_1 + 44 >> 2]) {
                              break block194
                             }
                             if (!(Math_fround(Math_abs(Math_fround(Math_fround(HEAPF32[$4_1 + 396 >> 2] + Math_fround(HEAPF32[$4_1 + 404 >> 2] * Math_fround(.5))) - HEAPF32[$8_1 + 24 >> 2]))) < Math_fround(24.0))) {
                              break block194
                             }
                             if (!(Math_fround(Math_abs(Math_fround(Math_fround(HEAPF32[$4_1 + 400 >> 2] + HEAPF32[$4_1 + 408 >> 2]) - HEAPF32[$8_1 + 28 >> 2]))) < Math_fround(34.0))) {
                              break block194
                             }
                             HEAP8[$8_1 + 48 | 0] = 1;
                             HEAP32[$8_1 + 40 >> 2] = 0;
                             HEAP32[$8_1 + 36 >> 2] = HEAP32[$8_1 + 32 >> 2];
                             HEAP32[$5_1 + 20 >> 2] = HEAP32[$8_1 + 8 >> 2];
                             HEAP32[$5_1 + 40 >> 2] = HEAP32[$8_1 + 32 >> 2] / 60;
                             $6_1 = HEAP32[$8_1 + 16 >> 2];
                             $0_1 = HEAP32[$8_1 + 12 >> 2];
                             HEAP32[$4_1 + 4 >> 2] = $11_1;
                             HEAP32[$4_1 >> 2] = 1;
                             HEAP32[$5_1 + 24 >> 2] = $0_1;
                             HEAP32[$5_1 + 28 >> 2] = $6_1;
                             HEAP32[$5_1 + 76 >> 2] = 2;
                             HEAP32[$5_1 + 68 >> 2] = 3;
                             HEAP32[$5_1 + 60 >> 2] = 1;
                             HEAP32[$5_1 + 72 >> 2] = $5_1 + 40;
                             HEAP32[$5_1 + 64 >> 2] = $5_1 + 20;
                             HEAP32[$5_1 + 56 >> 2] = $5_1 + 24;
                             $0_1 = $5_1 + 44 | 0;
                             $1_1 = $5_1 + 56 | 0;
                             $121($0_1, 1050446, $1_1);
                             $16($4_1, HEAP32[$5_1 + 48 >> 2], HEAP32[$5_1 + 52 >> 2], 240);
                             $10($0_1, 1, 1);
                             HEAP32[$5_1 + 112 >> 2] = 6;
                             HEAP32[$5_1 + 108 >> 2] = 1050942;
                             HEAP32[$5_1 + 104 >> 2] = 1;
                             HEAP32[$5_1 + 72 >> 2] = 10;
                             HEAP32[$5_1 + 68 >> 2] = 1052312;
                             HEAP32[$5_1 + 64 >> 2] = 0;
                             HEAP32[$5_1 + 56 >> 2] = 0;
                             HEAP32[$5_1 + 60 >> 2] = 2;
                             $7($5_1 + 8 | 0, $1_1);
                             break block194;
                            }
                            $0_1 = HEAP32[$4_1 + 272 >> 2];
                            if ($0_1 >>> 0 <= $11_1 >>> 0) {
                             break block199
                            }
                            HEAP8[($14_1 + HEAP32[$4_1 + 268 >> 2] | 0) + 48 | 0] = 2;
                            HEAP32[$4_1 >> 2] = 0;
                            HEAP32[$4_1 + 552 >> 2] = HEAP32[$4_1 + 552 >> 2] + 1;
                            HEAP32[$4_1 + 572 >> 2] = HEAP32[$4_1 + 572 >> 2] + 3e3;
                            $0_1 = HEAP32[$4_1 + 272 >> 2];
                            if ($0_1 >>> 0 <= $11_1 >>> 0) {
                             break block200
                            }
                            HEAP32[$5_1 + 40 >> 2] = HEAP32[($14_1 + HEAP32[$4_1 + 268 >> 2] | 0) + 36 >> 2] / 60;
                            HEAP32[$5_1 + 76 >> 2] = 2;
                            HEAP32[$5_1 + 72 >> 2] = $29_1;
                            HEAP32[$5_1 + 68 >> 2] = 2;
                            HEAP32[$5_1 + 64 >> 2] = $33_1;
                            HEAP32[$5_1 + 60 >> 2] = 2;
                            HEAP32[$5_1 + 56 >> 2] = $5_1 + 40;
                            $0_1 = $5_1 + 44 | 0;
                            $1_1 = $5_1 + 56 | 0;
                            $121($0_1, 1050544, $1_1);
                            $16($4_1, HEAP32[$5_1 + 48 >> 2], HEAP32[$5_1 + 52 >> 2], 300);
                            $10($0_1, 1, 1);
                            $13($4_1, 1, $12_1, $7_1, 2, 30);
                            HEAP32[$5_1 + 112 >> 2] = 7;
                            HEAP32[$5_1 + 108 >> 2] = 1050959;
                            HEAP32[$5_1 + 104 >> 2] = 1;
                            HEAP32[$5_1 + 72 >> 2] = 8;
                            HEAP32[$5_1 + 68 >> 2] = 1052420;
                            HEAP32[$5_1 + 64 >> 2] = 0;
                            HEAP32[$5_1 + 56 >> 2] = 0;
                            HEAP32[$5_1 + 60 >> 2] = 2;
                            $7($5_1 + 8 | 0, $1_1);
                            break block194;
                           }
                           $0_1 = HEAP32[$4_1 >> 2];
                           HEAP32[$4_1 >> 2] = 0;
                           block201 : {
                            if (($0_1 | 0) != 1) {
                             break block201
                            }
                            $0_1 = HEAP32[$4_1 + 4 >> 2];
                            if ($0_1 >>> 0 >= HEAPU32[$4_1 + 272 >> 2]) {
                             break block201
                            }
                            $0_1 = HEAP32[$4_1 + 268 >> 2] + Math_imul($0_1, 52) | 0;
                            if (HEAPU8[$0_1 + 48 | 0] != 1) {
                             break block201
                            }
                            HEAP8[$0_1 + 48 | 0] = 0;
                            HEAP32[$0_1 + 40 >> 2] = 0;
                            HEAP32[$0_1 + 44 >> 2] = 90;
                           }
                           $16($4_1, 1052327, 55, 220);
                           HEAP32[$5_1 + 112 >> 2] = 5;
                           HEAP32[$5_1 + 108 >> 2] = 1052382;
                           HEAP32[$5_1 + 104 >> 2] = 1;
                           HEAP32[$5_1 + 72 >> 2] = 11;
                           HEAP32[$5_1 + 68 >> 2] = 1051520;
                           HEAP32[$5_1 + 64 >> 2] = 0;
                           HEAP32[$5_1 + 56 >> 2] = 0;
                           HEAP32[$5_1 + 60 >> 2] = 2;
                           $7($5_1 + 8 | 0, $5_1 + 56 | 0);
                           break block194;
                          }
                          $135($11_1, $0_1, 1052280);
                          wasm2js_trap();
                         }
                         $135($11_1, $0_1, 1052296);
                         wasm2js_trap();
                        }
                        $135($11_1, $0_1, 1052388);
                        wasm2js_trap();
                       }
                       $135($11_1, $0_1, 1052404);
                       wasm2js_trap();
                      }
                      $11_1 = $11_1 + 1 | 0;
                      if (($21_1 | 0) != ($11_1 | 0)) {
                       continue
                      }
                      break;
                     };
                     $12_1 = Math_fround(HEAPF32[$4_1 + 396 >> 2] + Math_fround(HEAPF32[$4_1 + 404 >> 2] * Math_fround(.5)));
                     $7_1 = Math_fround(HEAPF32[$4_1 + 400 >> 2] + Math_fround(HEAPF32[$4_1 + 408 >> 2] * Math_fround(.5)));
                    }
                    $29_1 = HEAP32[$4_1 + 164 >> 2];
                    if ($29_1) {
                     $17_1 = 0;
                     $9_1 = 0;
                     while (1) {
                      block203 : {
                       block214 : {
                        block220 : {
                         block222 : {
                          block227 : {
                           block224 : {
                            block223 : {
                             block226 : {
                              block225 : {
                               block221 : {
                                block202 : {
                                 $1_1 = HEAP32[$4_1 + 164 >> 2];
                                 if ($9_1 >>> 0 < $1_1 >>> 0) {
                                  $8_1 = HEAP32[$4_1 + 160 >> 2] + $17_1 | 0;
                                  $0_1 = $8_1 + 66 | 0;
                                  if (!HEAPU8[$0_1 | 0]) {
                                   $1_1 = $8_1 + 60 | 0;
                                   $6_1 = HEAP32[$1_1 >> 2];
                                   if (($6_1 | 0) > 0) {
                                    break block202
                                   }
                                   $10_1 = HEAPF32[$8_1 + 44 >> 2];
                                   $13_1 = HEAPF32[$8_1 + 40 >> 2];
                                   if (!(Math_fround(Math_abs(Math_fround($13_1 - $12_1))) > Math_fround(760.0))) {
                                    if (!(Math_fround(Math_abs(Math_fround($10_1 - $7_1))) > Math_fround(520.0))) {
                                     break block203
                                    }
                                   }
                                   HEAP8[$0_1 | 0] = 1;
                                   HEAP8[$8_1 - -64 | 0] = 0;
                                   $0_1 = $8_1 + 20 | 0;
                                   HEAP32[$0_1 >> 2] = 0;
                                   HEAP32[$0_1 + 4 >> 2] = 0;
                                   HEAPF32[$8_1 + 8 >> 2] = $10_1;
                                   HEAPF32[$8_1 + 4 >> 2] = $13_1;
                                   HEAP32[$8_1 + 56 >> 2] = 0;
                                   HEAP32[$8_1 + 28 >> 2] = HEAP32[$8_1 + 32 >> 2];
                                   break block203;
                                  }
                                  if ($21($4_1, $9_1)) {
                                   break block203
                                  }
                                  $0_1 = $8_1 + 52 | 0;
                                  $11_1 = HEAP32[$0_1 >> 2];
                                  if (($11_1 | 0) > 0) {
                                   $11_1 = $11_1 - 1 | 0;
                                   HEAP32[$0_1 >> 2] = $11_1;
                                  }
                                  $23_1 = $8_1 + 48 | 0;
                                  $0_1 = HEAP32[$23_1 >> 2] + 1 | 0;
                                  HEAP32[$23_1 >> 2] = $0_1;
                                  $15_1 = $8_1 + 4 | 0;
                                  $19_1 = HEAPF32[$15_1 >> 2];
                                  $6_1 = $8_1 + 12 | 0;
                                  $22_1 = HEAPF32[$6_1 >> 2];
                                  $10_1 = Math_fround($12_1 - Math_fround($19_1 + Math_fround($22_1 * Math_fround(.5))));
                                  $13_1 = Math_fround(Math_abs($10_1));
                                  if ($13_1 > Math_fround(900.0)) {
                                   break block203
                                  }
                                  $14_1 = $8_1 + 8 | 0;
                                  $26_1 = HEAPF32[$14_1 >> 2];
                                  $21_1 = $8_1 + 16 | 0;
                                  $36_1 = Math_fround($26_1 + Math_fround(HEAPF32[$21_1 >> 2] * Math_fround(.5)));
                                  $16_1 = Math_fround($7_1 - $36_1);
                                  $27_1 = Math_fround(Math_abs($16_1));
                                  if ($27_1 > Math_fround(600.0)) {
                                   break block203
                                  }
                                  block219 : {
                                   block211 : {
                                    block217 : {
                                     block216 : {
                                      block215 : {
                                       block205 : {
                                        block208 : {
                                         block206 : {
                                          block204 : {
                                           block213 : {
                                            block212 : {
                                             block210 : {
                                              block209 : {
                                               block207 : {
                                                $24_1 = HEAPU8[$8_1 + 65 | 0];
                                                switch ($24_1 - 1 | 0) {
                                                case 0:
                                                 break block204;
                                                case 1:
                                                case 5:
                                                 break block205;
                                                case 2:
                                                 break block206;
                                                case 3:
                                                 break block207;
                                                case 4:
                                                 break block208;
                                                case 6:
                                                 break block209;
                                                case 7:
                                                 break block210;
                                                case 8:
                                                 break block211;
                                                case 9:
                                                 break block212;
                                                default:
                                                 break block213;
                                                };
                                               }
                                               $6_1 = $8_1 + 36 | 0;
                                               $10_1 = HEAPF32[$6_1 >> 2];
                                               $13_1 = Math_fround($19_1 + Math_fround($10_1 * Math_fround(.6000000238418579)));
                                               HEAPF32[$15_1 >> 2] = $13_1;
                                               (wasm2js_i32$0 = $14_1, wasm2js_f32$0 = Math_fround(Math_fround($157(Math_fround(Math_fround($0_1 >>> 0) * Math_fround(.04500000178813934))) * Math_fround(34.0)) + HEAPF32[$8_1 + 44 >> 2])), HEAPF32[wasm2js_i32$0 >> 2] = wasm2js_f32$0;
                                               if (!(Math_fround(Math_abs(Math_fround($13_1 - HEAPF32[$8_1 + 40 >> 2]))) > Math_fround(110.0))) {
                                                break block214
                                               }
                                               HEAPF32[$6_1 >> 2] = -$10_1;
                                               break block214;
                                              }
                                              $0_1 = $8_1 - -64 | 0;
                                              switch (HEAPU8[$0_1 | 0]) {
                                              case 0:
                                               break block215;
                                              case 1:
                                               break block216;
                                              default:
                                               break block217;
                                              };
                                             }
                                             $35($4_1, $9_1, Math_fround(.800000011920929));
                                             break block214;
                                            }
                                            $11_1 = $8_1 + 56 | 0;
                                            $24_1 = HEAP32[$11_1 >> 2] + 1 | 0;
                                            HEAP32[$11_1 >> 2] = $24_1;
                                            $23_1 = $8_1 + 67 | 0;
                                            $0_1 = HEAPU8[$23_1 | 0];
                                            block218 : {
                                             if (!($13_1 < Math_fround(320.0))) {
                                              break block218
                                             }
                                             if (($24_1 | 0) < 76) {
                                              break block218
                                             }
                                             if ($0_1 & 1) {
                                              break block219
                                             }
                                            }
                                            $13_1 = $0_1 & 1 ? Math_fround(0.0) : Math_fround(2.4000000953674316);
                                            $11_1 = $0_1 ^ 1;
                                            $20_1 = HEAPF32[$8_1 + 36 >> 2];
                                            break block220;
                                           }
                                           $35($4_1, $9_1, Math_fround(1.2999999523162842));
                                           break block214;
                                          }
                                          $13_1 = $154($10_1, $16_1);
                                          if ($13_1 < Math_fround(280.0)) {
                                           break block221
                                          }
                                          $0_1 = $8_1 + 36 | 0;
                                          $10_1 = HEAPF32[$0_1 >> 2];
                                          $13_1 = Math_fround($10_1 + HEAPF32[$15_1 >> 2]);
                                          HEAPF32[$15_1 >> 2] = $13_1;
                                          $16_1 = $157(Math_fround(Math_fround(HEAPU32[$23_1 >> 2]) * Math_fround(.05000000074505806)));
                                          HEAPF32[$14_1 >> 2] = HEAPF32[$8_1 + 44 >> 2] + Math_fround($16_1 * Math_fround(20.0));
                                          if (!(Math_fround(Math_abs(Math_fround($13_1 - HEAPF32[$8_1 + 40 >> 2]))) > Math_fround(120.0))) {
                                           break block214
                                          }
                                          HEAPF32[$0_1 >> 2] = -$10_1;
                                          break block214;
                                         }
                                         $35($4_1, $9_1, Math_fround(1.600000023841858));
                                         $10_1 = Math_fround(Math_floor(Math_fround(Math_fround(HEAPF32[$15_1 >> 2] + Math_fround(HEAPF32[$6_1 >> 2] * Math_fround(.5))) * Math_fround(.03125))));
                                         if (Math_fround(Math_abs($10_1)) < Math_fround(2147483648.0)) {
                                          $0_1 = ~~$10_1
                                         } else {
                                          $0_1 = -2147483648
                                         }
                                         $10_1 = Math_fround(Math_floor(Math_fround(Math_fround(Math_fround(HEAPF32[$14_1 >> 2] + HEAPF32[$21_1 >> 2]) + Math_fround(2.0)) * Math_fround(.03125))));
                                         if (Math_fround(Math_abs($10_1)) < Math_fround(2147483648.0)) {
                                          $6_1 = ~~$10_1
                                         } else {
                                          $6_1 = -2147483648
                                         }
                                         if (!($30($4_1, $0_1, $6_1) & 255)) {
                                          break block214
                                         }
                                         $29($4_1, $0_1, $6_1, 0);
                                         $1_1 = HEAP32[$4_1 + 164 >> 2];
                                         break block214;
                                        }
                                        $20_1 = Math_fround(1.2000000476837158);
                                        $0_1 = $13_1 < Math_fround(180.0) & $27_1 < Math_fround(60.0);
                                        if (!$0_1) {
                                         break block222
                                        }
                                        $20_1 = Math_fround(2.4000000953674316);
                                        if ($11_1) {
                                         break block222
                                        }
                                        HEAPF32[$8_1 + 36 >> 2] = $10_1 > Math_fround(0.0) ? Math_fround(1.0) : Math_fround(-1.0);
                                        break block222;
                                       }
                                       $6_1 = ($24_1 | 0) == 6;
                                       $11_1 = $8_1 + 36 | 0;
                                       $10_1 = HEAPF32[$11_1 >> 2];
                                       $19_1 = Math_fround($19_1 + Math_fround(($6_1 ? Math_fround(1.0) : Math_fround(1.399999976158142)) * $10_1));
                                       HEAPF32[$15_1 >> 2] = $19_1;
                                       $20_1 = $157(Math_fround(Math_fround($0_1 >>> 0) * Math_fround(.05999999865889549)));
                                       $22_1 = HEAPF32[$8_1 + 44 >> 2];
                                       if ($6_1) {
                                        break block223
                                       }
                                       break block224;
                                      }
                                      if (!($16_1 < Math_fround(260.0))) {
                                       break block214
                                      }
                                      if (!($13_1 < Math_fround(170.0))) {
                                       break block214
                                      }
                                      if (!($16_1 > Math_fround(-20.0))) {
                                       break block214
                                      }
                                      HEAP8[$0_1 | 0] = 1;
                                      HEAP32[$8_1 + 56 >> 2] = 70;
                                      $13_1 = $154($10_1, $16_1);
                                      HEAPF32[$8_1 + 36 >> 2] = $10_1 > Math_fround(0.0) ? Math_fround(1.0) : Math_fround(-1.0);
                                      $13_1 = $13_1 != $13_1 ? Math_fround(1.0) : $13_1;
                                      $13_1 = $13_1 > Math_fround(1.0) ? $13_1 : Math_fround(1.0);
                                      HEAPF32[$8_1 + 24 >> 2] = Math_fround($16_1 / $13_1) * Math_fround(3.4000000953674316);
                                      HEAPF32[$8_1 + 20 >> 2] = Math_fround($10_1 / $13_1) * Math_fround(3.4000000953674316);
                                      break block214;
                                     }
                                     HEAPF32[$15_1 >> 2] = $19_1 + HEAPF32[$8_1 + 20 >> 2];
                                     $6_1 = $8_1 + 24 | 0;
                                     $10_1 = HEAPF32[$6_1 >> 2];
                                     HEAPF32[$6_1 >> 2] = $10_1 + Math_fround(-.03999999910593033);
                                     HEAPF32[$14_1 >> 2] = $26_1 + $10_1;
                                     $11_1 = $8_1 + 56 | 0;
                                     $6_1 = HEAP32[$11_1 >> 2] - 1 | 0;
                                     HEAP32[$11_1 >> 2] = $6_1;
                                     if (($6_1 | 0) > 0) {
                                      break block214
                                     }
                                     HEAP8[$0_1 | 0] = 2;
                                     break block214;
                                    }
                                    $6_1 = $8_1 + 40 | 0;
                                    $10_1 = Math_fround(HEAPF32[$6_1 >> 2] - $19_1);
                                    $11_1 = $8_1 + 44 | 0;
                                    $16_1 = Math_fround(HEAPF32[$11_1 >> 2] - $26_1);
                                    $13_1 = $154($10_1, $16_1);
                                    if (!($13_1 < Math_fround(3.0))) {
                                     HEAPF32[$8_1 + 36 >> 2] = $10_1 > Math_fround(0.0) ? Math_fround(1.0) : Math_fround(-1.0);
                                     HEAPF32[$15_1 >> 2] = Math_fround(Math_fround($10_1 / $13_1) * Math_fround(2.200000047683716)) + HEAPF32[$15_1 >> 2];
                                     HEAPF32[$14_1 >> 2] = Math_fround(Math_fround($16_1 / $13_1) * Math_fround(2.200000047683716)) + HEAPF32[$14_1 >> 2];
                                     break block214;
                                    }
                                    HEAP8[$0_1 | 0] = 0;
                                    HEAPF32[$15_1 >> 2] = HEAPF32[$6_1 >> 2];
                                    HEAPF32[$14_1 >> 2] = HEAPF32[$11_1 >> 2];
                                    break block214;
                                   }
                                   $19_1 = $154($10_1, $16_1);
                                   $13_1 = HEAPF32[$15_1 >> 2];
                                   if ($19_1 < Math_fround(220.0)) {
                                    break block225
                                   }
                                   $0_1 = $8_1 + 36 | 0;
                                   $10_1 = HEAPF32[$0_1 >> 2];
                                   $13_1 = Math_fround($13_1 + Math_fround($10_1 * Math_fround(.5)));
                                   HEAPF32[$15_1 >> 2] = $13_1;
                                   if (Math_fround(Math_abs(Math_fround($13_1 - HEAPF32[$8_1 + 40 >> 2]))) > Math_fround(90.0)) {
                                    HEAPF32[$0_1 >> 2] = -$10_1
                                   }
                                   $10_1 = HEAPF32[$14_1 >> 2];
                                   $10_1 = Math_fround($10_1 + Math_fround(Math_fround(HEAPF32[$8_1 + 44 >> 2] - $10_1) * Math_fround(.019999999552965164)));
                                   break block226;
                                  }
                                  HEAP32[$11_1 >> 2] = 0;
                                  HEAP8[$23_1 | 0] = 0;
                                  $20_1 = $10_1 > Math_fround(0.0) ? Math_fround(1.0) : Math_fround(-1.0);
                                  HEAPF32[$8_1 + 36 >> 2] = $20_1;
                                  HEAP32[$8_1 + 24 >> 2] = -1056440320;
                                  $13_1 = Math_fround(2.4000000953674316);
                                  $11_1 = 1;
                                  break block220;
                                 }
                                 $135($9_1, $1_1, 1051884);
                                 wasm2js_trap();
                                }
                                HEAP32[$1_1 >> 2] = $6_1 - 1;
                                break block203;
                               }
                               HEAPF32[$8_1 + 36 >> 2] = $10_1 > Math_fround(0.0) ? Math_fround(1.0) : Math_fround(-1.0);
                               $35_1 = $10_1;
                               $10_1 = $13_1 != $13_1 ? Math_fround(1.0) : $13_1;
                               $10_1 = $10_1 > Math_fround(1.0) ? $10_1 : Math_fround(1.0);
                               HEAPF32[$15_1 >> 2] = Math_fround(Math_fround($35_1 / $10_1) * Math_fround(1.5)) + HEAPF32[$15_1 >> 2];
                               HEAPF32[$14_1 >> 2] = Math_fround(Math_fround($16_1 / $10_1) * Math_fround(1.5)) + HEAPF32[$14_1 >> 2];
                               break block214;
                              }
                              HEAPF32[$8_1 + 36 >> 2] = $10_1 > Math_fround(0.0) ? Math_fround(1.0) : Math_fround(-1.0);
                              $35_1 = $10_1;
                              $10_1 = $19_1 != $19_1 ? Math_fround(1.0) : $19_1;
                              $10_1 = $10_1 > Math_fround(1.0) ? $10_1 : Math_fround(1.0);
                              $13_1 = Math_fround($13_1 + Math_fround(Math_fround($35_1 / $10_1) * Math_fround(.8999999761581421)));
                              HEAPF32[$15_1 >> 2] = $13_1;
                              $10_1 = Math_fround(Math_fround(Math_fround($16_1 / $10_1) * Math_fround(.8999999761581421)) + HEAPF32[$14_1 >> 2]);
                             }
                             HEAPF32[$14_1 >> 2] = $10_1;
                             HEAP8[$8_1 - -64 | 0] = $19_1 < Math_fround(90.0);
                             $13_1 = Math_fround(Math_floor(Math_fround(Math_fround($13_1 + Math_fround(HEAPF32[$6_1 >> 2] * Math_fround(.5))) * Math_fround(.03125))));
                             if (Math_fround(Math_abs($13_1)) < Math_fround(2147483648.0)) {
                              $0_1 = ~~$13_1
                             } else {
                              $0_1 = -2147483648
                             }
                             $10_1 = Math_fround(Math_floor(Math_fround(Math_fround($10_1 + Math_fround(2.0)) * Math_fround(.03125))));
                             if (Math_fround(Math_abs($10_1)) < Math_fround(2147483648.0)) {
                              $6_1 = ~~$10_1
                             } else {
                              $6_1 = -2147483648
                             }
                             if (($22($4_1, $0_1, $6_1) & 239) == 11) {
                              break block214
                             }
                             HEAPF32[$14_1 >> 2] = HEAPF32[$14_1 >> 2] + Math_fround(2.0);
                             break block214;
                            }
                            if (!($16_1 < Math_fround(200.0))) {
                             break block224
                            }
                            if (!($13_1 < Math_fround(140.0))) {
                             break block224
                            }
                            if (!($16_1 > Math_fround(0.0))) {
                             break block224
                            }
                            $20_1 = Math_fround(1.2000000476837158);
                            $0_1 = 1;
                            break block227;
                           }
                           $20_1 = Math_fround(Math_fround(Math_fround(Math_fround($20_1 * Math_fround(24.0)) + $22_1) - $26_1) * Math_fround(.07999999821186066));
                           $0_1 = 0;
                          }
                          HEAPF32[$14_1 >> 2] = $26_1 + $20_1;
                          HEAP8[$8_1 - -64 | 0] = $0_1;
                          $13_1 = HEAPF32[$8_1 + 40 >> 2];
                          $16_1 = Math_fround($19_1 - $13_1);
                          if (!(Math_fround(Math_abs($16_1)) > Math_fround(150.0))) {
                           break block214
                          }
                          HEAPF32[$11_1 >> 2] = -$10_1;
                          HEAPF32[$15_1 >> 2] = $13_1 + Math_fround((wasm2js_scratch_store_i32(2, (wasm2js_scratch_store_f32($16_1), wasm2js_scratch_load_i32(2)) & -2147483648 | 1065353216), wasm2js_scratch_load_f32()) * Math_fround(150.0));
                          break block214;
                         }
                         $35($4_1, $9_1, $20_1);
                         HEAP8[$8_1 - -64 | 0] = $0_1;
                         break block214;
                        }
                        HEAP8[$8_1 - -64 | 0] = $11_1 & 1;
                        block229 : {
                         block228 : {
                          $10_1 = $20_1 > Math_fround(0.0) ? $22_1 : Math_fround(0.0);
                          $20_1 = Math_fround($19_1 + Math_fround($20_1 * $13_1));
                          $10_1 = Math_fround(Math_floor(Math_fround(Math_fround($10_1 + $20_1) * Math_fround(.03125))));
                          if (Math_fround(Math_abs($10_1)) < Math_fround(2147483648.0)) {
                           $0_1 = ~~$10_1
                          } else {
                           $0_1 = -2147483648
                          }
                          $10_1 = Math_fround(Math_floor(Math_fround($36_1 * Math_fround(.03125))));
                          if (Math_fround(Math_abs($10_1)) < Math_fround(2147483648.0)) {
                           $11_1 = ~~$10_1
                          } else {
                           $11_1 = -2147483648
                          }
                          $0_1 = $22($4_1, $0_1, $11_1) & 255;
                          if ($0_1 >>> 0 > 27) {
                           break block228
                          }
                          if (!(1 << $0_1 & 138759041)) {
                           break block228
                          }
                          HEAPF32[$15_1 >> 2] = $20_1;
                          break block229;
                         }
                         $0_1 = $8_1 + 36 | 0;
                         HEAPF32[$0_1 >> 2] = -HEAPF32[$0_1 >> 2];
                         $20_1 = HEAPF32[$15_1 >> 2];
                        }
                        $11_1 = $8_1 + 24 | 0;
                        $10_1 = Math_fround(HEAPF32[$11_1 >> 2] + Math_fround(.44999998807907104));
                        $10_1 = $10_1 != $10_1 ? Math_fround(8.0) : $10_1;
                        $10_1 = $10_1 < Math_fround(8.0) ? $10_1 : Math_fround(8.0);
                        HEAPF32[$11_1 >> 2] = $10_1;
                        $10_1 = Math_fround(HEAPF32[$14_1 >> 2] + $10_1);
                        HEAPF32[$14_1 >> 2] = $10_1;
                        $13_1 = Math_fround(Math_floor(Math_fround(Math_fround($20_1 + Math_fround(HEAPF32[$6_1 >> 2] * Math_fround(.5))) * Math_fround(.03125))));
                        if (Math_fround(Math_abs($13_1)) < Math_fround(2147483648.0)) {
                         $6_1 = ~~$13_1
                        } else {
                         $6_1 = -2147483648
                        }
                        $10_1 = Math_fround(Math_floor(Math_fround(Math_fround($10_1 + HEAPF32[$21_1 >> 2]) * Math_fround(.03125))));
                        if (Math_fround(Math_abs($10_1)) < Math_fround(2147483648.0)) {
                         $0_1 = ~~$10_1
                        } else {
                         $0_1 = -2147483648
                        }
                        $6_1 = $22($4_1, $6_1, $0_1);
                        HEAP8[$23_1 | 0] = 0;
                        $6_1 = $6_1 & 255;
                        block231 : {
                         block230 : {
                          if ($6_1 >>> 0 <= 27) {
                           if (1 << $6_1 & 134236545) {
                            break block230
                           }
                           if (($6_1 | 0) == 18) {
                            break block231
                           }
                          }
                          if (HEAPF32[$11_1 >> 2] >= Math_fround(0.0)) {
                           HEAP32[$11_1 >> 2] = 0;
                           HEAP8[$23_1 | 0] = 1;
                           HEAPF32[$14_1 >> 2] = Math_fround(Math_fround($0_1 | 0) * Math_fround(32.0)) - HEAPF32[$21_1 >> 2];
                          }
                          if (($6_1 | 0) == 18) {
                           break block231
                          }
                         }
                         if (!(HEAPF32[$14_1 >> 2] > Math_fround(Math_fround(HEAPU32[$4_1 + 528 >> 2]) * Math_fround(32.0)))) {
                          break block214
                         }
                        }
                        HEAP32[$11_1 >> 2] = 0;
                        HEAPF32[$15_1 >> 2] = HEAPF32[$8_1 + 40 >> 2];
                        HEAPF32[$14_1 >> 2] = HEAPF32[$8_1 + 44 >> 2];
                       }
                       if ($1_1 >>> 0 > $9_1 >>> 0) {
                        $0_1 = HEAP32[$4_1 + 160 >> 2] + $17_1 | 0;
                        if (!HEAPU8[$0_1 + 66 | 0]) {
                         break block203
                        }
                        $13_1 = HEAPF32[$4_1 + 396 >> 2];
                        $10_1 = HEAPF32[$0_1 + 4 >> 2];
                        if (!(Math_fround($13_1 + HEAPF32[$4_1 + 404 >> 2]) > Math_fround($10_1 + Math_fround(2.0)))) {
                         break block203
                        }
                        $16_1 = HEAPF32[$0_1 + 12 >> 2];
                        if (!($13_1 < Math_fround(Math_fround($10_1 + $16_1) + Math_fround(-2.0)))) {
                         break block203
                        }
                        $19_1 = HEAPF32[$4_1 + 400 >> 2];
                        $20_1 = Math_fround($19_1 + HEAPF32[$4_1 + 408 >> 2]);
                        $13_1 = HEAPF32[$0_1 + 8 >> 2];
                        if (!($20_1 > Math_fround($13_1 + Math_fround(2.0)))) {
                         break block203
                        }
                        $26_1 = HEAPF32[$0_1 + 16 >> 2];
                        if (!($19_1 < Math_fround($13_1 + $26_1))) {
                         break block203
                        }
                        $11_1 = 1;
                        $1_1 = HEAPU8[$0_1 + 65 | 0];
                        if (($1_1 | 0) == 9) {
                         $11_1 = HEAPU8[$0_1 - -64 | 0] != 1
                        }
                        $0_1 = 0;
                        $19_1 = HEAPF32[$4_1 + 416 >> 2];
                        block232 : {
                         if (!($19_1 > Math_fround(0.0))) {
                          break block232
                         }
                         if (!(Math_fround($13_1 + Math_fround($26_1 * Math_fround(.550000011920929))) >= Math_fround($20_1 - $19_1))) {
                          break block232
                         }
                         $0_1 = $11_1;
                        }
                        block234 : {
                         block233 : {
                          if ($0_1) {
                           break block233
                          }
                          if (HEAP32[$4_1 + 480 >> 2] > 0) {
                           break block233
                          }
                          if (!(HEAP8[$4_1 + 516 | 0] & 1)) {
                           break block234
                          }
                         }
                         $10_1 = HEAPF32[$4_1 + 420 >> 2];
                         if ($0_1) {
                          $18($4_1, $5_1 + 8 | 0, $9_1, ($1_1 | 0) == 8 ? 1 : 2, $10_1);
                          HEAP32[$4_1 + 644 >> 2] = 90;
                          $0_1 = HEAPU8[$4_1 + 664 | 0];
                          HEAP8[$4_1 + 512 | 0] = $0_1;
                          HEAP32[$4_1 + 432 >> 2] = HEAPU8[$4_1 + 648 | 0];
                          HEAPF32[$4_1 + 416 >> 2] = $0_1 ? Math_fround(-11.0) : Math_fround(-8.600000381469727);
                          break block203;
                         }
                         $18($4_1, $5_1 + 8 | 0, $9_1, 2, $10_1);
                         break block203;
                        }
                        $12($4_1, $5_1 + 8 | 0, Math_fround($10_1 + Math_fround($16_1 * Math_fround(.5))));
                        break block203;
                       }
                       $135($9_1, $1_1, 1051900);
                       wasm2js_trap();
                      }
                      $17_1 = $17_1 + 72 | 0;
                      $9_1 = $9_1 + 1 | 0;
                      if (($29_1 | 0) != ($9_1 | 0)) {
                       continue
                      }
                      break;
                     };
                    }
                    if (HEAPU8[$4_1 + 71 | 0] == 2) {
                     break block235
                    }
                    if (HEAPU8[$4_1 + 69 | 0] != 1) {
                     break block235
                    }
                    if (HEAP8[$4_1 + 70 | 0] & 1) {
                     break block235
                    }
                    $9_1 = HEAPU8[$4_1 + 511 | 0];
                    $7_1 = HEAPF32[$4_1 + 396 >> 2];
                    $10_1 = HEAPF32[$4_1 + 404 >> 2];
                    $13_1 = HEAPF32[$4_1 + 400 >> 2];
                    $19_1 = HEAPF32[$4_1 + 408 >> 2];
                    $11_1 = 0;
                    HEAP32[$5_1 + 52 >> 2] = 0;
                    HEAP32[$5_1 + 44 >> 2] = 0;
                    HEAP32[$5_1 + 48 >> 2] = 4;
                    $0_1 = 0;
                    $12_1 = Math_fround(Math_floor(Math_fround(Math_fround(HEAPF32[$4_1 + 16 >> 2] + Math_fround(HEAPF32[$4_1 + 24 >> 2] * Math_fround(.5))) * Math_fround(.03125))));
                    if (Math_fround(Math_abs($12_1)) < Math_fround(2147483648.0)) {
                     $1_1 = ~~$12_1
                    } else {
                     $1_1 = -2147483648
                    }
                    $12_1 = Math_fround(Math_floor(Math_fround(Math_fround(Math_fround(HEAPF32[$4_1 + 20 >> 2] + HEAPF32[$4_1 + 28 >> 2]) + Math_fround(1.0)) * Math_fround(.03125))));
                    if (Math_fround(Math_abs($12_1)) < Math_fround(2147483648.0)) {
                     $6_1 = ~~$12_1
                    } else {
                     $6_1 = -2147483648
                    }
                    $8_1 = $22($4_1, $1_1, $6_1) & 255;
                    block236 : {
                     if ($8_1 >>> 0 > 27) {
                      break block236
                     }
                     if (!(1 << $8_1 & 138759041)) {
                      break block236
                     }
                     $8_1 = $22($4_1, $1_1 - 1 | 0, $6_1) & 255;
                     if ($8_1 >>> 0 > 27) {
                      break block236
                     }
                     if (!(1 << $8_1 & 138759041)) {
                      break block236
                     }
                     $1_1 = $22($4_1, $1_1 + 1 | 0, $6_1) & 255;
                     if ($1_1 >>> 0 > 27) {
                      break block236
                     }
                     $0_1 = 138759041 >>> $1_1 | 0;
                    }
                    if (HEAPU8[$4_1 + 71 | 0] == 2) {
                     break block237
                    }
                    $16_1 = Math_fround($7_1 + Math_fround($10_1 * Math_fround(.5)));
                    $1_1 = HEAP32[$4_1 + 52 >> 2];
                    if (($1_1 | 0) > 0) {
                     HEAP32[$4_1 + 52 >> 2] = $1_1 - 1
                    }
                    $6_1 = HEAP32[$4_1 + 48 >> 2] + 1 | 0;
                    HEAP32[$4_1 + 48 >> 2] = $6_1;
                    $17_1 = HEAPU8[$4_1 + 64 | 0];
                    $20_1 = HEAPF32[$4_1 + 16 >> 2];
                    $36_1 = Math_fround(HEAPF32[$4_1 + 24 >> 2] * Math_fround(.5));
                    $7_1 = Math_fround($20_1 + $36_1);
                    $12_1 = Math_fround($16_1 - $7_1);
                    $27_1 = Math_fround($13_1 + Math_fround($19_1 * Math_fround(.5)));
                    $26_1 = HEAPF32[$4_1 + 20 >> 2];
                    $31_1 = HEAPF32[$4_1 + 28 >> 2];
                    $13_1 = Math_fround($26_1 + Math_fround($31_1 * Math_fround(.5)));
                    $22_1 = Math_fround($27_1 - $13_1);
                    $10_1 = $154($12_1, $22_1);
                    $10_1 = $10_1 != $10_1 ? Math_fround(1.0) : $10_1;
                    $10_1 = $10_1 > Math_fround(1.0) ? $10_1 : Math_fround(1.0);
                    $8_1 = ($17_1 | 0) == 2;
                    $19_1 = $8_1 ? Math_fround(1.4500000476837158) : Math_fround(1.0);
                    block244 : {
                     block248 : {
                      block247 : {
                       block242 : {
                        block241 : {
                         block238 : {
                          switch (HEAPU8[$4_1 + 68 | 0] - 1 | 0) {
                          case 1:
                           $16_1 = Math_fround(Math_fround(Math_fround($6_1 | 0) * Math_fround(.03999999910593033)) * $19_1);
                           (wasm2js_i32$0 = $4_1, wasm2js_f32$0 = Math_fround(Math_fround($158($16_1) * Math_fround(200.0)) + HEAPF32[$4_1 + 56 >> 2])), HEAPF32[wasm2js_i32$0 + 16 >> 2] = wasm2js_f32$0;
                           $19_1 = HEAPF32[$4_1 + 60 >> 2];
                           (wasm2js_i32$0 = $4_1, wasm2js_f32$0 = Math_fround(Math_fround($157(Math_fround($16_1 * Math_fround(1.5))) * Math_fround(60.0)) + Math_fround($19_1 + Math_fround(-50.0)))), HEAPF32[wasm2js_i32$0 + 20 >> 2] = wasm2js_f32$0;
                           $0_1 = HEAPU8[$4_1 + 66 | 0];
                           if (!(($6_1 | 0) % 180 | 0)) {
                            $0_1 = 0 - $0_1 | 0;
                            HEAP8[$4_1 + 66 | 0] = $0_1;
                           }
                           $15_1 = 1;
                           $11_1 = ($0_1 & 255) == 1 ? 2 : 1;
                           $0_1 = ($6_1 | 0) % 80 | 0;
                           if (!$0_1) {
                            break block241
                           }
                           $15_1 = 0;
                           $1_1 = 4;
                           break block242;
                          default:
                           if (!HEAPU8[$4_1 + 65 | 0]) {
                            break block243
                           }
                           $7_1 = Math_fround(HEAPF32[$4_1 + 36 >> 2] + Math_fround(.5));
                           $7_1 = $7_1 != $7_1 ? Math_fround(12.0) : $7_1;
                           $13_1 = $7_1 < Math_fround(12.0) ? $7_1 : Math_fround(12.0);
                           HEAPF32[$4_1 + 36 >> 2] = $13_1;
                           $7_1 = HEAPF32[$4_1 + 56 >> 2];
                           $10_1 = Math_fround($7_1 + Math_fround(-240.0));
                           $12_1 = Math_fround($7_1 + Math_fround(240.0));
                           if (!($10_1 <= $12_1)) {
                            break block244
                           }
                           $7_1 = Math_fround($26_1 + $13_1);
                           HEAPF32[$4_1 + 20 >> 2] = $7_1;
                           $19_1 = Math_fround($20_1 + HEAPF32[$4_1 + 32 >> 2]);
                           $10_1 = $10_1 > $19_1 ? $10_1 : $19_1;
                           $12_1 = $10_1 > $12_1 ? $12_1 : $10_1;
                           HEAPF32[$4_1 + 16 >> 2] = $12_1;
                           if (!($13_1 > Math_fround(0.0))) {
                            break block237
                           }
                           $1_1 = 4;
                           $10_1 = HEAPF32[$4_1 + 60 >> 2];
                           if (!($10_1 <= $7_1) & $0_1) {
                            break block245
                           }
                           HEAP8[$4_1 + 71 | 0] = 1;
                           HEAP8[$4_1 + 65 | 0] = 0;
                           HEAP32[$4_1 + 36 >> 2] = 0;
                           $10_1 = $10_1 != $10_1 ? $7_1 : $10_1;
                           $7_1 = $7_1 != $7_1 ? $10_1 : $7_1;
                           $10_1 = $7_1 > $10_1 ? $10_1 : $7_1;
                           HEAPF32[$4_1 + 20 >> 2] = $10_1;
                           $7_1 = HEAPF32[$4_1 + 592 >> 2];
                           $7_1 = $7_1 != $7_1 ? Math_fround(9.0) : $7_1;
                           HEAPF32[$4_1 + 592 >> 2] = $7_1 > Math_fround(9.0) ? $7_1 : Math_fround(9.0);
                           $7_1 = Math_fround($36_1 + $12_1);
                           $10_1 = Math_fround($31_1 + $10_1);
                           $13($4_1, 2, $7_1, $10_1, 8, 20);
                           $13($4_1, 4, $7_1, $10_1, 7, 16);
                           HEAP32[$5_1 + 112 >> 2] = 5;
                           HEAP32[$5_1 + 108 >> 2] = 1050914;
                           HEAP32[$5_1 + 104 >> 2] = 1;
                           HEAP32[$5_1 + 72 >> 2] = 4;
                           HEAP32[$5_1 + 68 >> 2] = 1051712;
                           HEAP32[$5_1 + 64 >> 2] = 0;
                           HEAP32[$5_1 + 56 >> 2] = 0;
                           HEAP32[$5_1 + 60 >> 2] = 2;
                           $0_1 = $5_1 + 8 | 0;
                           $7($0_1, $5_1 + 56 | 0);
                           if (!($9_1 & 1)) {
                            break block245
                           }
                           if (!(Math_fround(Math_abs(Math_fround($16_1 - $7_1))) < Math_fround(170.0))) {
                            break block245
                           }
                           if (!(Math_fround(Math_abs(Math_fround($27_1 - $10_1))) < Math_fround(80.0))) {
                            break block245
                           }
                           HEAP32[$4_1 + 444 >> 2] = 0;
                           $12($4_1, $0_1, $7_1);
                           break block245;
                          case 0:
                           break block238;
                          };
                         }
                         $16_1 = Math_fround(Math_fround(Math_fround($6_1 | 0) * Math_fround(.03500000014901161)) * $19_1);
                         (wasm2js_i32$0 = $4_1, wasm2js_f32$0 = Math_fround(Math_fround($157($16_1) * Math_fround(190.0)) + HEAPF32[$4_1 + 56 >> 2])), HEAPF32[wasm2js_i32$0 + 16 >> 2] = wasm2js_f32$0;
                         (wasm2js_i32$0 = $4_1, wasm2js_f32$0 = Math_fround(Math_fround($158(Math_fround($16_1 + $16_1)) * Math_fround(40.0)) + HEAPF32[$4_1 + 60 >> 2])), HEAPF32[wasm2js_i32$0 + 20 >> 2] = wasm2js_f32$0;
                         $1_1 = 4;
                         if (($6_1 | 0) % (($8_1 ? 70 : 90) | 0) | 0) {
                          break block245
                         }
                         $0_1 = HEAPU8[$4_1 + 67 | 0];
                         $36($5_1 + 44 | 0);
                         $11_1 = HEAP32[$5_1 + 48 >> 2];
                         HEAP8[$11_1 + 17 | 0] = $0_1;
                         HEAP8[$11_1 + 16 | 0] = 3;
                         $16_1 = Math_fround($22_1 / $10_1);
                         HEAPF32[$11_1 + 12 >> 2] = $16_1 * Math_fround(4.400000095367432);
                         $10_1 = Math_fround($12_1 / $10_1);
                         HEAPF32[$11_1 + 8 >> 2] = $10_1 * Math_fround(4.400000095367432);
                         HEAPF32[$11_1 + 4 >> 2] = $13_1;
                         HEAPF32[$11_1 >> 2] = $7_1;
                         $9_1 = 1;
                         HEAP32[$5_1 + 52 >> 2] = 1;
                         if (HEAPU8[$4_1 + 64 | 0] != 2) {
                          break block246
                         }
                         HEAP32[$5_1 + 64 >> 2] = -1095552205;
                         HEAP32[$5_1 + 68 >> 2] = 1051931443;
                         $1_1 = $5_1 - -64 | 0;
                         $0_1 = 0;
                         while (1) {
                          $19_1 = HEAPF32[$1_1 + ($0_1 << 2) >> 2];
                          $12_1 = $158($19_1);
                          $19_1 = $157($19_1);
                          $20_1 = Math_fround(Math_fround(Math_fround($10_1 * $19_1) + Math_fround($16_1 * $12_1)) * Math_fround(4.0));
                          $6_1 = HEAPU8[$4_1 + 67 | 0];
                          if (HEAP32[$5_1 + 44 >> 2] == ($9_1 | 0)) {
                           $36($5_1 + 44 | 0);
                           $11_1 = HEAP32[$5_1 + 48 >> 2];
                          }
                          $0_1 = Math_imul($9_1, 20) + $11_1 | 0;
                          HEAP8[$0_1 + 17 | 0] = $6_1;
                          HEAP8[$0_1 + 16 | 0] = 3;
                          HEAPF32[$0_1 + 12 >> 2] = $20_1;
                          HEAPF32[$0_1 + 8 >> 2] = Math_fround(Math_fround($10_1 * $12_1) - Math_fround($16_1 * $19_1)) * Math_fround(4.0);
                          HEAPF32[$0_1 + 4 >> 2] = $13_1;
                          HEAPF32[$0_1 >> 2] = $7_1;
                          $0_1 = 1;
                          $6_1 = $9_1 + 1 | 0;
                          HEAP32[$5_1 + 52 >> 2] = $6_1;
                          $9_1 = 2;
                          if (($6_1 | 0) != 3) {
                           continue
                          }
                          break;
                         };
                         $0_1 = 3;
                         break block247;
                        }
                        $36($5_1 + 44 | 0);
                        $1_1 = HEAP32[$5_1 + 48 >> 2];
                        HEAP8[$1_1 + 17 | 0] = $11_1;
                        HEAP8[$1_1 + 16 | 0] = 3;
                        HEAPF32[$1_1 + 4 >> 2] = $13_1;
                        HEAPF32[$1_1 >> 2] = $7_1;
                        HEAPF32[$1_1 + 12 >> 2] = Math_fround($22_1 / $10_1) * Math_fround(4.599999904632568);
                        HEAPF32[$1_1 + 8 >> 2] = Math_fround($12_1 / $10_1) * Math_fround(4.599999904632568);
                        HEAP32[$5_1 + 52 >> 2] = 1;
                        $17_1 = HEAPU8[$4_1 + 64 | 0];
                       }
                       if (($17_1 & 255) != 2) {
                        break block248
                       }
                       if ((HEAP32[$4_1 + 48 >> 2] % 150 | 0) != 75) {
                        break block248
                       }
                       $6_1 = Math_imul($15_1, 20);
                       $9_1 = 0;
                       $17_1 = -160;
                       while (1) {
                        $10_1 = Math_fround(Math_fround(Math_fround($9_1 >>> 0) * Math_fround(6.2831854820251465)) * Math_fround(.125));
                        $12_1 = Math_fround($157($10_1) * Math_fround(3.200000047683716));
                        $10_1 = Math_fround($158($10_1) * Math_fround(3.200000047683716));
                        $8_1 = $9_1 + $15_1 | 0;
                        if (($8_1 | 0) == HEAP32[$5_1 + 44 >> 2]) {
                         $36($5_1 + 44 | 0);
                         $1_1 = HEAP32[$5_1 + 48 >> 2];
                        }
                        $0_1 = ($1_1 + $6_1 | 0) + $17_1 | 0;
                        HEAP8[$0_1 + 177 | 0] = $11_1;
                        HEAP8[$0_1 + 176 | 0] = 3;
                        HEAPF32[$0_1 + 172 >> 2] = $12_1;
                        HEAPF32[$0_1 + 168 >> 2] = $10_1;
                        HEAPF32[$0_1 + 164 >> 2] = $13_1;
                        HEAPF32[$0_1 + 160 >> 2] = $7_1;
                        HEAP32[$5_1 + 52 >> 2] = $8_1 + 1;
                        $9_1 = $9_1 + 1 | 0;
                        $17_1 = $17_1 + 20 | 0;
                        if ($17_1) {
                         continue
                        }
                        break;
                       };
                       $0_1 = $9_1 + $15_1 | 0;
                      }
                      $0_1 = Math_imul($0_1, 20);
                      break block249;
                     }
                     if (!$0_1) {
                      break block246
                     }
                     $1_1 = HEAP32[$5_1 + 48 >> 2];
                     $11_1 = HEAP32[$5_1 + 44 >> 2];
                     break block245;
                    }
                    HEAPF32[$5_1 + 40 >> 2] = $10_1;
                    HEAPF32[$5_1 + 24 >> 2] = $12_1;
                    break block250;
                   }
                   $135($0_1, $1_1, 1052432);
                   wasm2js_trap();
                  }
                  $135($0_1, $1_1, 1052200);
                  wasm2js_trap();
                 }
                 $135($0_1, $1_1, 1052184);
                 wasm2js_trap();
                }
                $135($15_1, $11_1, 1052496);
                wasm2js_trap();
               }
               $13_1 = Math_fround($19_1 * ($7_1 < $16_1 ? Math_fround(1.5) : Math_fround(-1.5)));
               HEAPF32[$4_1 + 32 >> 2] = $13_1;
               $19_1 = Math_fround($20_1 + $13_1);
               HEAPF32[$4_1 + 16 >> 2] = $19_1;
               $16_1 = HEAPF32[$4_1 + 56 >> 2];
               $13_1 = Math_fround($16_1 + Math_fround(-220.0));
               $16_1 = Math_fround($16_1 + Math_fround(220.0));
               if (!($13_1 <= $16_1)) {
                break block251
               }
               $13_1 = $13_1 > $19_1 ? $13_1 : $19_1;
               HEAPF32[$4_1 + 16 >> 2] = $13_1 > $16_1 ? $16_1 : $13_1;
               if (!(($6_1 | 0) % ((($17_1 | 0) == 2 ? 80 : 110) | 0) | 0)) {
                HEAP32[$4_1 + 36 >> 2] = -1053294592;
                HEAP8[$4_1 + 65 | 0] = 1;
                HEAP8[$4_1 + 71 | 0] = 0;
                $7_1 = Math_fround($12_1 / Math_fround(40.0));
                $7_1 = $7_1 < Math_fround(-4.0) ? Math_fround(-4.0) : $7_1;
                HEAPF32[$4_1 + 32 >> 2] = $7_1 > Math_fround(4.0) ? Math_fround(4.0) : $7_1;
                break block237;
               }
               if (($17_1 | 0) != 2) {
                break block237
               }
               $1_1 = 4;
               if ((($6_1 | 0) % 70 | 0) != 35) {
                break block245
               }
               $36($5_1 + 44 | 0);
               $0_1 = HEAP32[$5_1 + 48 >> 2];
               HEAP16[$0_1 + 16 >> 1] = 516;
               HEAP32[$0_1 + 12 >> 2] = -1063256064;
               HEAPF32[$0_1 + 4 >> 2] = $26_1 + Math_fround(10.0);
               HEAPF32[$0_1 >> 2] = $7_1;
               HEAPF32[$0_1 + 8 >> 2] = Math_fround($12_1 / $10_1) * Math_fround(4.5);
              }
              $0_1 = 20;
             }
             $1_1 = HEAP32[$5_1 + 16 >> 2];
             if (($1_1 | 0) == HEAP32[$5_1 + 8 >> 2]) {
              $14($5_1 + 8 | 0)
             }
             $6_1 = HEAP32[$5_1 + 12 >> 2] + Math_imul($1_1, 40) | 0;
             HEAP32[$6_1 + 8 >> 2] = 9;
             HEAP32[$6_1 + 4 >> 2] = 1051932;
             HEAP32[$6_1 >> 2] = 0;
             HEAP32[$5_1 + 16 >> 2] = $1_1 + 1;
             $8_1 = $4_1 + 300 | 0;
             $1_1 = HEAP32[$5_1 + 48 >> 2];
             $14_1 = $0_1 + $1_1 | 0;
             $11_1 = HEAP32[$5_1 + 44 >> 2];
             $9_1 = $1_1;
             while (1) {
              $6_1 = HEAPU8[$9_1 + 16 | 0];
              if (($6_1 | 0) == 255) {
               break block245
              }
              $15_1 = HEAPU8[$9_1 + 17 | 0];
              $7_1 = HEAPF32[$9_1 + 12 >> 2];
              $10_1 = HEAPF32[$9_1 + 8 >> 2];
              $12_1 = HEAPF32[$9_1 + 4 >> 2];
              $13_1 = HEAPF32[$9_1 >> 2];
              $17_1 = HEAP32[$4_1 + 612 >> 2];
              HEAP32[$4_1 + 612 >> 2] = $17_1 + 1;
              $0_1 = HEAP32[$4_1 + 308 >> 2];
              if (($0_1 | 0) == HEAP32[$4_1 + 300 >> 2]) {
               $20($8_1)
              }
              HEAP32[$4_1 + 308 >> 2] = $0_1 + 1;
              $0_1 = HEAP32[$4_1 + 304 >> 2] + Math_imul($0_1, 36) | 0;
              HEAP8[$0_1 + 34 | 0] = 0;
              HEAP8[$0_1 + 33 | 0] = $6_1;
              HEAP8[$0_1 + 32 | 0] = $15_1;
              HEAPF32[$0_1 + 28 >> 2] = ($6_1 | 0) == 4 ? Math_fround(9.0) : Math_fround(8.0);
              HEAP32[$0_1 + 20 >> 2] = 160;
              HEAP32[$0_1 + 24 >> 2] = 160;
              HEAPF32[$0_1 + 16 >> 2] = $7_1;
              HEAPF32[$0_1 + 12 >> 2] = $10_1;
              HEAPF32[$0_1 + 8 >> 2] = $12_1;
              HEAPF32[$0_1 + 4 >> 2] = $13_1;
              HEAP32[$0_1 >> 2] = $17_1;
              $9_1 = $9_1 + 20 | 0;
              if (($14_1 | 0) != ($9_1 | 0)) {
               continue
              }
              break;
             };
             break block245;
            }
            HEAPF32[$5_1 + 40 >> 2] = $13_1;
            HEAPF32[$5_1 + 24 >> 2] = $16_1;
            break block250;
           }
           $1_1 = 4;
          }
          HEAP32[$5_1 + 60 >> 2] = $1_1;
          HEAP32[$5_1 + 56 >> 2] = $11_1;
          $10($5_1 + 56 | 0, 4, 20);
          if (HEAPU8[$4_1 + 71 | 0] == 2) {
           break block235
          }
          $10_1 = HEAPF32[$4_1 + 396 >> 2];
          $7_1 = HEAPF32[$4_1 + 16 >> 2];
          if (!(Math_fround($10_1 + HEAPF32[$4_1 + 404 >> 2]) > Math_fround($7_1 + Math_fround(4.0)))) {
           break block235
          }
          $12_1 = HEAPF32[$4_1 + 24 >> 2];
          if (!($10_1 < Math_fround(Math_fround($7_1 + $12_1) + Math_fround(-4.0)))) {
           break block235
          }
          $13_1 = HEAPF32[$4_1 + 400 >> 2];
          $16_1 = Math_fround($13_1 + HEAPF32[$4_1 + 408 >> 2]);
          $10_1 = HEAPF32[$4_1 + 20 >> 2];
          if (!($16_1 > Math_fround($10_1 + Math_fround(4.0)))) {
           break block235
          }
          $19_1 = HEAPF32[$4_1 + 28 >> 2];
          if (!($13_1 < Math_fround($10_1 + $19_1))) {
           break block235
          }
          block253 : {
           $13_1 = HEAPF32[$4_1 + 416 >> 2];
           block252 : {
            if (!($13_1 > Math_fround(0.0))) {
             if (HEAPU8[$4_1 + 516 | 0]) {
              break block252
             }
             break block253;
            }
            if (Math_fround($10_1 + Math_fround($19_1 * Math_fround(.5))) >= Math_fround($16_1 - $13_1)) {
             break block252
            }
            if (!(HEAP8[$4_1 + 516 | 0] & 1)) {
             break block253
            }
           }
           HEAP8[$4_1 + 516 | 0] = 0;
           HEAP32[$4_1 + 416 >> 2] = -1054343168;
           $19($4_1, $5_1 + 8 | 0, 2, 0, $4_1);
           break block235;
          }
          if (HEAP32[$4_1 + 480 >> 2] <= 0) {
           $12($4_1, $5_1 + 8 | 0, Math_fround($7_1 + Math_fround($12_1 * Math_fround(.5))));
           break block235;
          }
          HEAP32[$4_1 + 480 >> 2] = 0;
          HEAPF32[$4_1 + 412 >> 2] = HEAPF32[$4_1 + 420 >> 2] * Math_fround(-6.0);
          $19($4_1, $5_1 + 8 | 0, 1, 0, $4_1);
         }
         $0_1 = HEAP32[$4_1 + 308 >> 2];
         HEAP32[$4_1 + 308 >> 2] = 0;
         $6_1 = HEAP32[$4_1 + 304 >> 2];
         $33_1 = HEAP32[$4_1 + 300 >> 2];
         HEAP32[$4_1 + 300 >> 2] = 0;
         HEAP32[$4_1 + 304 >> 2] = 4;
         $8($5_1 + 56 | 0, $0_1, 0, 4, 36);
         $1_1 = HEAP32[$5_1 + 60 >> 2];
         if (HEAP32[$5_1 + 56 >> 2] != 1) {
          HEAP32[$5_1 + 52 >> 2] = 0;
          $24_1 = HEAP32[$5_1 + 64 >> 2];
          HEAP32[$5_1 + 48 >> 2] = $24_1;
          HEAP32[$5_1 + 44 >> 2] = $1_1;
          $8_1 = $6_1;
          block254 : {
           if (!$0_1) {
            break block254
           }
           $32_1 = $8_1 + Math_imul($0_1, 36) | 0;
           $11_1 = 0;
           $9_1 = $8_1;
           while (1) {
            $14_1 = HEAPU8[$9_1 + 34 | 0];
            if (($14_1 | 0) == 2) {
             break block254
            }
            $23_1 = HEAPU8[$9_1 + 35 | 0];
            $15_1 = HEAPU8[$9_1 + 32 | 0];
            $6_1 = HEAP32[$9_1 + 28 >> 2];
            $29_1 = HEAP32[$9_1 + 24 >> 2];
            $10_1 = HEAPF32[$9_1 + 16 >> 2];
            $13_1 = HEAPF32[$9_1 + 12 >> 2];
            $7_1 = HEAPF32[$9_1 + 4 >> 2];
            $34_1 = HEAP32[$9_1 >> 2];
            $1_1 = HEAP32[$9_1 + 20 >> 2] - 1 | 0;
            block262 : {
             block266 : {
              block259 : {
               block265 : {
                block260 : {
                 block256 : {
                  $12_1 = HEAPF32[$9_1 + 8 >> 2];
                  block258 : {
                   block255 : {
                    block257 : {
                     $21_1 = HEAPU8[$9_1 + 33 | 0];
                     switch ($21_1 | 0) {
                     case 0:
                      break block255;
                     case 1:
                     case 2:
                      break block256;
                     default:
                      break block257;
                     };
                    }
                    $10_1 = ($21_1 | 0) == 4 ? Math_fround($10_1 + Math_fround(.25)) : $10_1;
                    break block258;
                   }
                   $10_1 = Math_fround($10_1 + Math_fround(.30000001192092896));
                  }
                  $12_1 = Math_fround($12_1 + $10_1);
                  $7_1 = Math_fround($7_1 + $13_1);
                  if (!($14_1 & 1)) {
                   if (!(Math_fround(Math_abs(Math_fround($7_1 - Math_fround(HEAPF32[$4_1 + 396 >> 2] + Math_fround(HEAPF32[$4_1 + 404 >> 2] * Math_fround(.5)))))) < Math_fround(16.0))) {
                    break block259
                   }
                   if (Math_fround(Math_abs(Math_fround($12_1 - Math_fround(HEAPF32[$4_1 + 400 >> 2] + Math_fround(HEAPF32[$4_1 + 408 >> 2] * Math_fround(.5)))))) < Math_fround(18.0)) {
                    break block260
                   }
                   break block259;
                  }
                  $17_1 = HEAP32[$4_1 + 212 >> 2];
                  if ($17_1) {
                   $0_1 = HEAP32[$4_1 + 208 >> 2] + 13 | 0;
                   while (1) {
                    block261 : {
                     if (HEAPU8[$0_1 | 0]) {
                      break block261
                     }
                     $16_1 = HEAPF32[$0_1 - 9 >> 2];
                     if (!(Math_fround(Math_abs(Math_fround($7_1 - $16_1))) < Math_fround(24.0))) {
                      break block261
                     }
                     $19_1 = HEAPF32[$0_1 - 5 >> 2];
                     if (!($12_1 > Math_fround($19_1 + Math_fround(-64.0)))) {
                      break block261
                     }
                     if (!($12_1 < Math_fround($19_1 + Math_fround(4.0)))) {
                      break block261
                     }
                     $1_1 = HEAPU8[$0_1 - 1 | 0];
                     if (($1_1 | 0) != ($15_1 | 0)) {
                      $25($4_1, $16_1, Math_fround($19_1 + Math_fround(-70.0)), 1052104, 10, $1_1 >>> 0 < 4 ? 252120576 >>> ($1_1 << 3) | 0 : 0);
                      $0_1 = HEAP32[$5_1 + 16 >> 2];
                      if (($0_1 | 0) == HEAP32[$5_1 + 8 >> 2]) {
                       $14($5_1 + 8 | 0)
                      }
                      $1_1 = HEAP32[$5_1 + 12 >> 2] + Math_imul($0_1, 40) | 0;
                      HEAP32[$1_1 + 8 >> 2] = 11;
                      HEAP32[$1_1 + 4 >> 2] = 1051520;
                      HEAP32[$1_1 >> 2] = 0;
                      HEAP32[$5_1 + 16 >> 2] = $0_1 + 1;
                      break block262;
                     }
                     HEAP8[$0_1 | 0] = 1;
                     HEAP32[$4_1 + 572 >> 2] = HEAP32[$4_1 + 572 >> 2] + 2500;
                     $7_1 = Math_fround($19_1 + Math_fround(-44.0));
                     $0_1 = $15_1 >>> 0 < 4 ? 252120576 >>> ($15_1 << 3) | 0 : 0;
                     $13($4_1, 1, $16_1, $7_1, $0_1, 28);
                     $13($4_1, 4, $16_1, $7_1, $0_1, 16);
                     HEAP32[$5_1 + 112 >> 2] = 7;
                     HEAP32[$5_1 + 108 >> 2] = 1050959;
                     HEAP32[$5_1 + 104 >> 2] = 1;
                     HEAP32[$5_1 + 72 >> 2] = 8;
                     HEAP32[$5_1 + 68 >> 2] = 1052114;
                     HEAP32[$5_1 + 64 >> 2] = 0;
                     HEAP32[$5_1 + 56 >> 2] = 0;
                     HEAP32[$5_1 + 60 >> 2] = 2;
                     $0_1 = $5_1 + 8 | 0;
                     $7($0_1, $5_1 + 56 | 0);
                     $33($4_1, $0_1);
                     break block262;
                    }
                    $0_1 = $0_1 + 16 | 0;
                    $17_1 = $17_1 - 1 | 0;
                    if ($17_1) {
                     continue
                    }
                    break;
                   };
                  }
                  if (($1_1 | 0) <= 0) {
                   break block262
                  }
                  $28_1 = HEAP32[$4_1 + 164 >> 2];
                  if ($28_1) {
                   $0_1 = 0;
                   $17_1 = 66;
                   while (1) {
                    block263 : {
                     block264 : {
                      $14_1 = HEAP32[$4_1 + 164 >> 2];
                      if ($14_1 >>> 0 > $0_1 >>> 0) {
                       if (HEAPU8[HEAP32[$4_1 + 160 >> 2] + $17_1 | 0] != 1) {
                        break block263
                       }
                       if ($21($4_1, $0_1)) {
                        break block263
                       }
                       $14_1 = HEAP32[$4_1 + 164 >> 2];
                       if ($14_1 >>> 0 <= $0_1 >>> 0) {
                        break block264
                       }
                       $14_1 = HEAP32[$4_1 + 160 >> 2] + $17_1 | 0;
                       $16_1 = HEAPF32[$14_1 - 62 >> 2];
                       if (!(Math_fround($16_1 + Math_fround(-4.0)) < $7_1)) {
                        break block263
                       }
                       if (!(Math_fround(Math_fround($16_1 + HEAPF32[$14_1 - 54 >> 2]) + Math_fround(4.0)) > $7_1)) {
                        break block263
                       }
                       $16_1 = HEAPF32[$14_1 - 58 >> 2];
                       if (!($12_1 > Math_fround($16_1 + Math_fround(-4.0)))) {
                        break block263
                       }
                       if (!($12_1 < Math_fround(Math_fround($16_1 + HEAPF32[$14_1 - 50 >> 2]) + Math_fround(4.0)))) {
                        break block263
                       }
                       $18($4_1, $5_1 + 8 | 0, $0_1, 1, $13_1 >= Math_fround(0.0) ? Math_fround(1.0) : Math_fround(-1.0));
                       $13($4_1, 0, $7_1, $12_1, $15_1 >>> 0 < 4 ? 252120576 >>> ($15_1 << 3) | 0 : 0, 8);
                       break block262;
                      }
                      $135($0_1, $14_1, 1052124);
                      wasm2js_trap();
                     }
                     $135($0_1, $14_1, 1052140);
                     wasm2js_trap();
                    }
                    $17_1 = $17_1 + 72 | 0;
                    $0_1 = $0_1 + 1 | 0;
                    if (($28_1 | 0) != ($0_1 | 0)) {
                     continue
                    }
                    break;
                   };
                  }
                  if (HEAPU8[$4_1 + 71 | 0] == 2) {
                   break block265
                  }
                  if (HEAPU8[$4_1 + 69 | 0] != 1) {
                   break block265
                  }
                  if (HEAP8[$4_1 + 70 | 0] & 1) {
                   break block265
                  }
                  $16_1 = HEAPF32[$4_1 + 16 >> 2];
                  if (!($16_1 < $7_1)) {
                   break block265
                  }
                  if (!(Math_fround($16_1 + HEAPF32[$4_1 + 24 >> 2]) > $7_1)) {
                   break block265
                  }
                  $16_1 = HEAPF32[$4_1 + 20 >> 2];
                  if (!($16_1 < $12_1)) {
                   break block265
                  }
                  if (!($12_1 < Math_fround($16_1 + HEAPF32[$4_1 + 28 >> 2]))) {
                   break block265
                  }
                  $19($4_1, $5_1 + 8 | 0, 1, 1, $15_1);
                  $13($4_1, 0, $7_1, $12_1, $15_1 >>> 0 < 4 ? 252120576 >>> ($15_1 << 3) | 0 : 0, 10);
                  break block262;
                 }
                 if (($1_1 | 0) <= 0) {
                  break block262
                 }
                 if (HEAP32[$5_1 + 44 >> 2] == ($11_1 | 0)) {
                  $20($5_1 + 44 | 0);
                  $24_1 = HEAP32[$5_1 + 48 >> 2];
                 }
                 $0_1 = Math_imul($11_1, 36) + $24_1 | 0;
                 HEAP8[$0_1 + 35 | 0] = $23_1;
                 HEAP8[$0_1 + 34 | 0] = $14_1;
                 break block266;
                }
                $12($4_1, $5_1 + 8 | 0, $7_1);
                $1_1 = 0;
                break block259;
               }
               block267 : {
                $16_1 = Math_fround(Math_floor(Math_fround($7_1 * Math_fround(.03125))));
                if (Math_fround(Math_abs($16_1)) < Math_fround(2147483648.0)) {
                 $14_1 = ~~$16_1
                } else {
                 $14_1 = -2147483648
                }
                $16_1 = Math_fround(Math_floor(Math_fround($12_1 * Math_fround(.03125))));
                if (Math_fround(Math_abs($16_1)) < Math_fround(2147483648.0)) {
                 $0_1 = ~~$16_1
                } else {
                 $0_1 = -2147483648
                }
                $28_1 = $22($4_1, $14_1, $0_1);
                $17_1 = $28_1 & 255;
                if ($17_1 >>> 0 <= 27) {
                 if (1 << $17_1 & 138496897) {
                  break block267
                 }
                 if (($17_1 | 0) == 18) {
                  break block262
                 }
                }
                $31($4_1, $14_1, $0_1, $15_1);
                $13($4_1, 0, $7_1, $12_1, $15_1 >>> 0 < 4 ? 252120576 >>> ($15_1 << 3) | 0 : 0, 10);
                $0_1 = HEAP32[$5_1 + 16 >> 2];
                if (($0_1 | 0) == HEAP32[$5_1 + 8 >> 2]) {
                 $14($5_1 + 8 | 0)
                }
                $1_1 = HEAP32[$5_1 + 12 >> 2] + Math_imul($0_1, 40) | 0;
                HEAP32[$1_1 + 8 >> 2] = 5;
                HEAP32[$1_1 + 4 >> 2] = 1052156;
                HEAP32[$1_1 >> 2] = 0;
                HEAP32[$5_1 + 16 >> 2] = $0_1 + 1;
                break block262;
               }
               if (($28_1 & 239) == 11) {
                break block262
               }
               if (HEAP32[$5_1 + 44 >> 2] == ($11_1 | 0)) {
                $20($5_1 + 44 | 0)
               }
               $24_1 = HEAP32[$5_1 + 48 >> 2];
               $0_1 = $24_1 + Math_imul($11_1, 36) | 0;
               HEAP8[$0_1 + 35 | 0] = $23_1;
               HEAP8[$0_1 + 34 | 0] = 1;
               break block266;
              }
              block268 : {
               if (($21_1 | 0) == 4) {
                $16_1 = Math_fround(Math_floor(Math_fround($7_1 * Math_fround(.03125))));
                if (Math_fround(Math_abs($16_1)) < Math_fround(2147483648.0)) {
                 $0_1 = ~~$16_1
                } else {
                 $0_1 = -2147483648
                }
                $16_1 = Math_fround(Math_floor(Math_fround($12_1 * Math_fround(.03125))));
                if (Math_fround(Math_abs($16_1)) < Math_fround(2147483648.0)) {
                 $14_1 = ~~$16_1
                } else {
                 $14_1 = -2147483648
                }
                $0_1 = $22($4_1, $0_1, $14_1) & 255;
                if ($0_1 >>> 0 > 27) {
                 break block268
                }
                if (!(1 << $0_1 & 138759041)) {
                 break block268
                }
               }
               if (($1_1 | 0) <= 0) {
                break block262
               }
               if (HEAP32[$5_1 + 44 >> 2] == ($11_1 | 0)) {
                $20($5_1 + 44 | 0)
               }
               $24_1 = HEAP32[$5_1 + 48 >> 2];
               $0_1 = $24_1 + Math_imul($11_1, 36) | 0;
               HEAP8[$0_1 + 35 | 0] = $23_1;
               HEAP8[$0_1 + 34 | 0] = 0;
               break block266;
              }
              $13($4_1, 5, $7_1, $12_1, 8, 8);
              break block262;
             }
             HEAP8[$0_1 + 33 | 0] = $21_1;
             HEAP8[$0_1 + 32 | 0] = $15_1;
             HEAP32[$0_1 + 24 >> 2] = $29_1;
             HEAP32[$0_1 + 28 >> 2] = $6_1;
             HEAP32[$0_1 + 20 >> 2] = $1_1;
             HEAPF32[$0_1 + 16 >> 2] = $10_1;
             HEAPF32[$0_1 + 12 >> 2] = $13_1;
             HEAPF32[$0_1 + 8 >> 2] = $12_1;
             HEAPF32[$0_1 + 4 >> 2] = $7_1;
             HEAP32[$0_1 >> 2] = $34_1;
             $11_1 = $11_1 + 1 | 0;
             HEAP32[$5_1 + 52 >> 2] = $11_1;
            }
            $9_1 = $9_1 + 36 | 0;
            if (($32_1 | 0) != ($9_1 | 0)) {
             continue
            }
            break;
           };
          }
          HEAP32[$5_1 + 60 >> 2] = $8_1;
          HEAP32[$5_1 + 56 >> 2] = $33_1;
          $10($5_1 + 56 | 0, 4, 36);
          $0_1 = $4_1 + 300 | 0;
          $10($0_1, 4, 36);
          HEAP32[$0_1 + 8 >> 2] = HEAP32[$5_1 + 52 >> 2];
          $1_1 = HEAP32[$5_1 + 48 >> 2];
          HEAP32[$0_1 >> 2] = HEAP32[$5_1 + 44 >> 2];
          HEAP32[$0_1 + 4 >> 2] = $1_1;
          $8_1 = $4_1 + 348 | 0;
          $7_1 = Math_fround(Math_fround(HEAPF32[$4_1 + 400 >> 2] + Math_fround(HEAPF32[$4_1 + 408 >> 2] * Math_fround(.5))) * Math_fround(.03125));
          if (Math_fround(Math_abs($7_1)) < Math_fround(2147483648.0)) {
           $0_1 = ~~$7_1
          } else {
           $0_1 = -2147483648
          }
          $14_1 = ($0_1 | 0) / 4 | 0;
          $7_1 = Math_fround(Math_fround(HEAPF32[$4_1 + 396 >> 2] + Math_fround(HEAPF32[$4_1 + 404 >> 2] * Math_fround(.5))) * Math_fround(.03125));
          if (Math_fround(Math_abs($7_1)) < Math_fround(2147483648.0)) {
           $0_1 = ~~$7_1
          } else {
           $0_1 = -2147483648
          }
          $15_1 = ($0_1 | 0) / 4 | 0;
          $11_1 = -2;
          while (1) {
           $0_1 = $11_1;
           $17_1 = ($0_1 | 0) == 2;
           $11_1 = $17_1 ? 2 : $0_1 + 1 | 0;
           $1_1 = $0_1 + $14_1 | 0;
           $0_1 = -3;
           while (1) {
            block269 : {
             $6_1 = $0_1 + $15_1 | 0;
             if (($6_1 | $1_1) < 0) {
              break block269
             }
             $9_1 = HEAP32[$4_1 + 532 >> 2];
             if ($9_1 >>> 0 <= $6_1 >>> 0) {
              break block269
             }
             if ($1_1 >>> 0 >= HEAPU32[$4_1 + 536 >> 2]) {
              break block269
             }
             $6_1 = $6_1 + Math_imul($1_1, $9_1) | 0;
             $9_1 = HEAP32[$4_1 + 140 >> 2];
             if ($6_1 >>> 0 < $9_1 >>> 0) {
              $9_1 = $6_1 + HEAP32[$4_1 + 136 >> 2] | 0;
              if (HEAPU8[$9_1 | 0]) {
               break block269
              }
              HEAP8[$9_1 | 0] = 1;
              $9_1 = HEAP32[$4_1 + 356 >> 2];
              if (($9_1 | 0) == HEAP32[$4_1 + 348 >> 2]) {
               $32($8_1)
              }
              HEAP32[$4_1 + 356 >> 2] = $9_1 + 1;
              HEAP32[HEAP32[$4_1 + 352 >> 2] + ($9_1 << 2) >> 2] = $6_1;
              break block269;
             }
             $135($6_1, $9_1, 1051188);
             wasm2js_trap();
            }
            $6_1 = ($0_1 | 0) == 3;
            if (!$6_1) {
             $0_1 = $6_1 ? 3 : $0_1 + 1 | 0;
             if (($0_1 | 0) <= 3) {
              continue
             }
            }
            break;
           };
           if (!$17_1 & ($11_1 | 0) <= 2) {
            continue
           }
           break;
          };
          $37($5_1, $4_1);
          $0_1 = HEAP32[$5_1 >> 2];
          block270 : {
           $1_1 = HEAP32[$5_1 + 4 >> 2];
           if (($1_1 | 0) == HEAP32[$4_1 + 76 >> 2]) {
            if (!$152($0_1, HEAP32[$4_1 + 72 >> 2], $1_1)) {
             break block270
            }
           }
           block273 : {
            block272 : {
             block271 : {
              if (($1_1 | 0) == HEAP32[$4_1 + 84 >> 2]) {
               if (!$152($0_1, HEAP32[$4_1 + 80 >> 2], $1_1)) {
                break block271
               }
              }
              HEAP32[$4_1 + 624 >> 2] = 0;
              HEAP32[$4_1 + 84 >> 2] = $1_1;
              HEAP32[$4_1 + 80 >> 2] = $0_1;
              break block272;
             }
             $6_1 = HEAP32[$4_1 + 624 >> 2] + 1 | 0;
             HEAP32[$4_1 + 624 >> 2] = $6_1;
             if (($6_1 | 0) > 40) {
              break block273
             }
            }
            if (($1_1 | 0) != 4) {
             break block3
            }
            if ((HEAPU8[$0_1 | 0] | HEAPU8[$0_1 + 1 | 0] << 8 | (HEAPU8[$0_1 + 2 | 0] << 16 | HEAPU8[$0_1 + 3 | 0] << 24)) != 1936944994) {
             break block3
            }
           }
           HEAP32[$4_1 + 624 >> 2] = 0;
           HEAP32[$4_1 + 76 >> 2] = $1_1;
           HEAP32[$4_1 + 72 >> 2] = $0_1;
           break block3;
          }
          HEAP32[$4_1 + 624 >> 2] = 0;
          HEAP32[$4_1 + 84 >> 2] = $1_1;
          HEAP32[$4_1 + 80 >> 2] = $0_1;
          break block3;
         }
         $117($1_1, HEAP32[$5_1 + 64 >> 2]);
         wasm2js_trap();
        }
        $10_1 = HEAPF32[$4_1 + 584 >> 2];
        $7_1 = Math_fround(Math_fround(Math_fround(HEAPU32[$4_1 + 524 >> 2]) * Math_fround(32.0)) - $2_1);
        $7_1 = $7_1 != $7_1 ? Math_fround(0.0) : $7_1;
        $7_1 = $7_1 > Math_fround(0.0) ? $7_1 : Math_fround(0.0);
        $12_1 = Math_fround(Math_fround(Math_fround(HEAPF32[$4_1 + 396 >> 2] + Math_fround(HEAPF32[$4_1 + 404 >> 2] * Math_fround(.5))) + Math_fround(HEAPF32[$4_1 + 420 >> 2] * Math_fround(48.0))) - Math_fround($2_1 * Math_fround(.5)));
        $12_1 = $12_1 < Math_fround(0.0) ? Math_fround(0.0) : $12_1;
        HEAPF32[$4_1 + 584 >> 2] = $10_1 + Math_fround(Math_fround(($7_1 < $12_1 ? $7_1 : $12_1) - $10_1) * Math_fround(.14000000059604645));
        $10_1 = HEAPF32[$4_1 + 588 >> 2];
        $7_1 = Math_fround(Math_fround(Math_fround(HEAPU32[$4_1 + 528 >> 2]) * Math_fround(32.0)) - $3_1);
        $7_1 = $7_1 != $7_1 ? Math_fround(0.0) : $7_1;
        $7_1 = $7_1 > Math_fround(0.0) ? $7_1 : Math_fround(0.0);
        $12_1 = Math_fround((HEAPF32[$4_1 + 416 >> 2] > Math_fround(7.0) ? Math_fround(60.0) : Math_fround(0.0)) + Math_fround(Math_fround(HEAPF32[$4_1 + 400 >> 2] + Math_fround(HEAPF32[$4_1 + 408 >> 2] * Math_fround(.5))) + Math_fround($3_1 * Math_fround(-.5199999809265137))));
        $12_1 = $12_1 < Math_fround(0.0) ? Math_fround(0.0) : $12_1;
        HEAPF32[$4_1 + 588 >> 2] = $10_1 + Math_fround(Math_fround(($7_1 < $12_1 ? $7_1 : $12_1) - $10_1) * Math_fround(.14000000059604645));
       }
       HEAP32[$37_1 + 8 >> 2] = HEAP32[$5_1 + 16 >> 2];
       $1_1 = HEAP32[$5_1 + 12 >> 2];
       HEAP32[$37_1 >> 2] = HEAP32[$5_1 + 8 >> 2];
       HEAP32[$37_1 + 4 >> 2] = $1_1;
       global$0 = $5_1 + 144 | 0;
       break block274;
      }
      HEAP32[$5_1 + 64 >> 2] = $5_1 + 24;
      HEAP32[$5_1 + 68 >> 2] = 4;
      HEAP32[$5_1 + 56 >> 2] = $5_1 + 40;
      HEAP32[$5_1 + 60 >> 2] = 4;
      $132(1048911, $5_1 + 56 | 0, 1051432);
      wasm2js_trap();
     }
     $23_1 = HEAP32[$25_1 + 56 >> 2];
     $21_1 = HEAP32[$25_1 + 60 >> 2];
     $11_1 = global$0 + -64 | 0;
     global$0 = $11_1;
     $1_1 = $11_1 + 8 | 0;
     $39($1_1, 4096);
     $0_1 = HEAP32[$11_1 + 16 >> 2];
     if (($0_1 | 0) == HEAP32[$11_1 + 8 >> 2]) {
      $2($1_1, $0_1, 1, 1, 1)
     }
     HEAP8[$0_1 + HEAP32[$11_1 + 12 >> 2] | 0] = 123;
     HEAP32[$11_1 + 16 >> 2] = $0_1 + 1;
     $0_1 = $11_1 + 8 | 0;
     $46($0_1, 1053908, 5, HEAP32[$4_1 + 88 >> 2], HEAP32[$4_1 + 92 >> 2]);
     $46($0_1, 1052322, 5, HEAP32[$4_1 + 576 >> 2], 0);
     $42($0_1, 1053913, 7, HEAPU8[$4_1 + 661 | 0]);
     $43($0_1, 1053920, 7, HEAPF32[$4_1 + 584 >> 2]);
     $43($0_1, 1053927, 7, HEAPF32[$4_1 + 588 >> 2]);
     $43($0_1, 1053934, 5, HEAPF32[$4_1 + 592 >> 2]);
     $1_1 = HEAP32[$4_1 + 568 >> 2];
     $46($0_1, 1053939, 4, $1_1, $1_1 >> 31);
     $1_1 = HEAP32[$4_1 + 572 >> 2];
     $46($0_1, 1053943, 5, $1_1, $1_1 >> 31);
     $1_1 = HEAP32[$4_1 + 552 >> 2];
     $46($0_1, 1053948, 6, $1_1, $1_1 >> 31);
     $1_1 = HEAP32[$4_1 + 628 >> 2];
     $46($0_1, 1053954, 12, $1_1, $1_1 >> 31);
     $1_1 = HEAP32[$4_1 + 632 >> 2];
     $46($0_1, 1053966, 12, $1_1, $1_1 >> 31);
     $42($0_1, 1053978, 10, HEAPU8[$4_1 + 659 | 0]);
     $46($0_1, 1053988, 13, HEAP32[$4_1 + 564 >> 2], 0);
     $42($0_1, 1054001, 7, HEAPU8[$4_1 + 662 | 0]);
     $1_1 = HEAP32[$4_1 + 608 >> 2];
     $46($0_1, 1054008, 10, $1_1, $1_1 >> 31);
     $42($0_1, 1054018, 11, HEAPU8[$4_1 + 663 | 0]);
     $1_1 = HEAP32[$4_1 + 620 >> 2];
     $46($0_1, 1054029, 10, $1_1, $1_1 >> 31);
     $1_1 = HEAP32[$4_1 + 596 >> 2];
     $46($0_1, 1054039, 9, $1_1, $1_1 >> 31);
     $1_1 = HEAP32[$4_1 + 600 >> 2];
     if (($1_1 | 0) != HEAP32[$4_1 + 604 >> 2]) {
      HEAP32[$4_1 + 604 >> 2] = $1_1;
      $44($0_1, 1054048, 4, HEAP32[$4_1 + 316 >> 2], HEAP32[$4_1 + 320 >> 2]);
     }
     $0_1 = $11_1 + 8 | 0;
     $44($0_1, 1054052, 5, HEAP32[$4_1 + 72 >> 2], HEAP32[$4_1 + 76 >> 2]);
     $1_1 = HEAP32[$4_1 + 640 >> 2];
     $46($0_1, 1051877, 5, $1_1, $1_1 >> 31);
     $1_1 = HEAP32[$4_1 + 636 >> 2];
     $46($0_1, 1052161, 4, $1_1, $1_1 >> 31);
     $1($0_1, 1054057, 6);
     $1_1 = HEAP32[$11_1 + 16 >> 2];
     if (($1_1 | 0) == HEAP32[$11_1 + 8 >> 2]) {
      $2($0_1, $1_1, 1, 1, 1)
     }
     HEAP8[$1_1 + HEAP32[$11_1 + 12 >> 2] | 0] = 123;
     HEAP32[$11_1 + 16 >> 2] = $1_1 + 1;
     $0_1 = $11_1 + 8 | 0;
     $43($0_1, 1054063, 1, HEAPF32[$4_1 + 396 >> 2]);
     $43($0_1, 1054064, 1, HEAPF32[$4_1 + 400 >> 2]);
     $43($0_1, 1054065, 2, HEAPF32[$4_1 + 412 >> 2]);
     $43($0_1, 1054067, 2, HEAPF32[$4_1 + 416 >> 2]);
     $1_1 = HEAPF32[$4_1 + 420 >> 2] < Math_fround(0.0);
     $46($0_1, 1054069, 6, $1_1 ? -1 : 1, $1_1 ? -1 : 0);
     $42($0_1, 1054075, 8, HEAPU8[$4_1 + 511 | 0]);
     $1_1 = HEAP32[$4_1 + 436 >> 2];
     $46($0_1, 1054083, 2, $1_1, $1_1 >> 31);
     $1_1 = HEAP32[$4_1 + 440 >> 2];
     $46($0_1, 1054085, 5, $1_1, $1_1 >> 31);
     $1_1 = HEAP32[$4_1 + 444 >> 2];
     $46($0_1, 1054090, 6, $1_1, $1_1 >> 31);
     $42($0_1, 1054096, 8, HEAPU8[$4_1 + 513 | 0]);
     $42($0_1, 1054104, 8, HEAPU8[$4_1 + 514 | 0]);
     $42($0_1, 1054112, 7, HEAPU8[$4_1 + 515 | 0]);
     $1_1 = HEAPU8[$4_1 + 510 | 0] << 2;
     $44($0_1, 1054119, 5, HEAP32[$1_1 + 1059124 >> 2], HEAP32[$1_1 + 1059108 >> 2]);
     $1_1 = HEAP32[$4_1 + 448 >> 2];
     $46($0_1, 1054124, 6, $1_1, $1_1 >> 31);
     $1_1 = HEAP32[$4_1 + 452 >> 2];
     $46($0_1, 1054130, 9, $1_1, $1_1 >> 31);
     $1_1 = HEAP8[$4_1 + 508 | 0];
     $46($0_1, 1054139, 8, $1_1, $1_1 >> 31);
     $46($0_1, 1054147, 10, HEAPU8[$4_1 + 509 | 0], 0);
     $1_1 = HEAP32[$4_1 + 460 >> 2];
     $46($0_1, 1054157, 5, $1_1, $1_1 >> 31);
     $1_1 = HEAP32[$4_1 + 464 >> 2];
     $46($0_1, 1054162, 8, $1_1, $1_1 >> 31);
     $1_1 = HEAP32[$4_1 + 472 >> 2];
     $46($0_1, 1054170, 8, $1_1, $1_1 >> 31);
     $1_1 = HEAP32[$4_1 + 476 >> 2];
     $46($0_1, 1054178, 8, $1_1, $1_1 >> 31);
     $1_1 = HEAP32[$4_1 + 480 >> 2];
     $46($0_1, 1054186, 9, $1_1, $1_1 >> 31);
     $1_1 = HEAP32[$4_1 + 484 >> 2];
     $46($0_1, 1054195, 12, $1_1, $1_1 >> 31);
     $42($0_1, 1054207, 8, HEAPU8[$4_1 + 516 | 0]);
     $46($0_1, 1054215, 4, HEAP32[$4_1 + 488 >> 2], 0);
     $1_1 = HEAP32[$4_1 + 492 >> 2];
     $46($0_1, 1054219, 9, $1_1, $1_1 >> 31);
     $1_1 = HEAP32[$4_1 + 504 >> 2];
     $46($0_1, 1054228, 10, $1_1, $1_1 >> 31);
     $47($0_1, 125);
     $1_1 = HEAP32[$11_1 + 16 >> 2];
     if (($1_1 | 0) == HEAP32[$11_1 + 8 >> 2]) {
      $2($0_1, $1_1, 1, 1, 1)
     }
     HEAP8[$1_1 + HEAP32[$11_1 + 12 >> 2] | 0] = 44;
     HEAP32[$11_1 + 16 >> 2] = $1_1 + 1;
     $1_1 = $11_1 + 8 | 0;
     $1($1_1, 1054238, 8);
     $0_1 = HEAP32[$11_1 + 16 >> 2];
     if (($0_1 | 0) == HEAP32[$11_1 + 8 >> 2]) {
      $2($1_1, $0_1, 1, 1, 1)
     }
     HEAP8[$0_1 + HEAP32[$11_1 + 12 >> 2] | 0] = 123;
     HEAP32[$11_1 + 16 >> 2] = $0_1 + 1;
     $0_1 = $11_1 + 8 | 0;
     $42($0_1, 1054246, 10, HEAPU8[$4_1 + 648 | 0]);
     $42($0_1, 1054256, 12, HEAPU8[$4_1 + 649 | 0]);
     $42($0_1, 1054268, 11, HEAPU8[$4_1 + 650 | 0]);
     $42($0_1, 1054279, 10, HEAPU8[$4_1 + 651 | 0]);
     $42($0_1, 1054289, 10, HEAPU8[$4_1 + 652 | 0]);
     $42($0_1, 1054299, 11, HEAPU8[$4_1 + 653 | 0]);
     $42($0_1, 1054310, 11, HEAPU8[$4_1 + 654 | 0]);
     $42($0_1, 1054321, 9, HEAPU8[$4_1 + 655 | 0]);
     $42($0_1, 1054330, 9, HEAPU8[$4_1 + 656 | 0]);
     $42($0_1, 1054339, 8, HEAPU8[$4_1 + 657 | 0]);
     $42($0_1, 1054347, 8, HEAPU8[$4_1 + 658 | 0]);
     $47($0_1, 125);
     $1_1 = HEAP32[$11_1 + 16 >> 2];
     if (($1_1 | 0) == HEAP32[$11_1 + 8 >> 2]) {
      $2($0_1, $1_1, 1, 1, 1)
     }
     HEAP8[$1_1 + HEAP32[$11_1 + 12 >> 2] | 0] = 44;
     HEAP32[$11_1 + 16 >> 2] = $1_1 + 1;
     $1_1 = $11_1 + 8 | 0;
     $1($1_1, 1054355, 8);
     block275 : {
      if (HEAPU8[$4_1 + 71 | 0] != 2) {
       $0_1 = HEAP32[$11_1 + 16 >> 2];
       if (($0_1 | 0) == HEAP32[$11_1 + 8 >> 2]) {
        $2($1_1, $0_1, 1, 1, 1)
       }
       HEAP8[$0_1 + HEAP32[$11_1 + 12 >> 2] | 0] = 123;
       HEAP32[$11_1 + 16 >> 2] = $0_1 + 1;
       $0_1 = $11_1 + 8 | 0;
       $1_1 = HEAPU8[$4_1 + 68 | 0] << 2;
       $44($0_1, 1054363, 4, HEAP32[$1_1 + 1059152 >> 2], HEAP32[$1_1 + 1059140 >> 2]);
       $44($0_1, 1054367, 4, HEAP32[$4_1 + 8 >> 2], HEAP32[$4_1 + 12 >> 2]);
       $43($0_1, 1054063, 1, HEAPF32[$4_1 + 16 >> 2]);
       $43($0_1, 1054064, 1, HEAPF32[$4_1 + 20 >> 2]);
       $43($0_1, 1054371, 1, HEAPF32[$4_1 + 24 >> 2]);
       $43($0_1, 1054372, 1, HEAPF32[$4_1 + 28 >> 2]);
       $1_1 = HEAP32[$4_1 + 40 >> 2];
       $46($0_1, 1054083, 2, $1_1, $1_1 >> 31);
       $1_1 = HEAP32[$4_1 + 44 >> 2];
       $46($0_1, 1054085, 5, $1_1, $1_1 >> 31);
       $42($0_1, 1054373, 6, HEAPU8[$4_1 + 69 | 0]);
       $42($0_1, 1054379, 8, HEAPU8[$4_1 + 70 | 0]);
       $46($0_1, 1054387, 5, HEAPU8[$4_1 + 64 | 0], 0);
       $46($0_1, 1054392, 5, HEAPU8[$4_1 + 65 | 0], 0);
       $1_1 = HEAP32[$4_1 + 52 >> 2];
       $46($0_1, 1054397, 9, $1_1, $1_1 >> 31);
       $1_1 = HEAP8[$4_1 + 66 | 0];
       $46($0_1, 1054139, 8, $1_1, $1_1 >> 31);
       $46($0_1, 1054406, 11, HEAPU8[$4_1 + 67 | 0], 0);
       $42($0_1, 1054075, 8, HEAPU8[$4_1 + 71 | 0]);
       $47($0_1, 125);
       $1_1 = HEAP32[$11_1 + 16 >> 2];
       if (($1_1 | 0) == HEAP32[$11_1 + 8 >> 2]) {
        $2($0_1, $1_1, 1, 1, 1)
       }
       HEAP8[$1_1 + HEAP32[$11_1 + 12 >> 2] | 0] = 44;
       $0_1 = $1_1 + 1 | 0;
       break block275;
      }
      $1_1 = HEAP32[$11_1 + 16 >> 2];
      if (HEAP32[$11_1 + 8 >> 2] - $1_1 >>> 0 <= 4) {
       $2($11_1 + 8 | 0, $1_1, 5, 1, 1);
       $1_1 = HEAP32[$11_1 + 16 >> 2];
      }
      $0_1 = HEAP32[$11_1 + 12 >> 2] + $1_1 | 0;
      $6_1 = HEAPU8[1054417] | HEAPU8[1054418] << 8 | (HEAPU8[1054419] << 16 | HEAPU8[1054420] << 24);
      HEAP8[$0_1 | 0] = $6_1;
      HEAP8[$0_1 + 1 | 0] = $6_1 >>> 8;
      HEAP8[$0_1 + 2 | 0] = $6_1 >>> 16;
      HEAP8[$0_1 + 3 | 0] = $6_1 >>> 24;
      HEAP8[$0_1 + 4 | 0] = HEAPU8[1054421];
      $0_1 = $1_1 + 5 | 0;
     }
     HEAP32[$11_1 + 16 >> 2] = $0_1;
     $7_1 = HEAPF32[$4_1 + 584 >> 2];
     $10_1 = HEAPF32[$4_1 + 588 >> 2];
     $1_1 = $11_1 + 8 | 0;
     $1($1_1, 1054422, 7);
     $0_1 = HEAP32[$11_1 + 16 >> 2];
     if (($0_1 | 0) == HEAP32[$11_1 + 8 >> 2]) {
      $2($1_1, $0_1, 1, 1, 1)
     }
     HEAP8[$0_1 + HEAP32[$11_1 + 12 >> 2] | 0] = 91;
     $0_1 = $0_1 + 1 | 0;
     HEAP32[$11_1 + 16 >> 2] = $0_1;
     $1_1 = HEAP32[$4_1 + 164 >> 2];
     if ($1_1) {
      $12_1 = Math_fround($10_1 + Math_fround(-260.0));
      $13_1 = Math_fround($7_1 + Math_fround(-260.0));
      $10_1 = Math_fround(Math_fround($3_1 + $10_1) + Math_fround(260.0));
      $7_1 = Math_fround(Math_fround($2_1 + $7_1) + Math_fround(260.0));
      $9_1 = Math_imul($1_1, 72);
      $8_1 = HEAP32[$4_1 + 160 >> 2];
      $1_1 = 0;
      while (1) {
       $6_1 = $1_1 + $8_1 | 0;
       block276 : {
        if (!HEAPU8[$6_1 + 66 | 0]) {
         break block276
        }
        if (!(HEAP8[$4_1 + 661 | 0] & 1) & HEAPU8[$6_1 + 68 | 0] == 1) {
         break block276
        }
        $2_1 = HEAPF32[$6_1 + 4 >> 2];
        if ($2_1 < $13_1) {
         break block276
        }
        if ($2_1 > $7_1) {
         break block276
        }
        $3_1 = HEAPF32[$6_1 + 8 >> 2];
        if ($3_1 < $12_1) {
         break block276
        }
        if ($3_1 > $10_1) {
         break block276
        }
        if (HEAP32[$11_1 + 8 >> 2] == ($0_1 | 0)) {
         $2($11_1 + 8 | 0, $0_1, 1, 1, 1)
        }
        HEAP8[HEAP32[$11_1 + 12 >> 2] + $0_1 | 0] = 91;
        HEAP32[$11_1 + 16 >> 2] = $0_1 + 1;
        $5_1 = $11_1 + 8 | 0;
        $41($5_1, $30_1, $18_1);
        $0_1 = HEAP32[$11_1 + 16 >> 2];
        if (($0_1 | 0) == HEAP32[$11_1 + 8 >> 2]) {
         $2($5_1, $0_1, 1, 1, 1)
        }
        HEAP8[$0_1 + HEAP32[$11_1 + 12 >> 2] | 0] = 44;
        HEAP32[$11_1 + 16 >> 2] = $0_1 + 1;
        $5_1 = $11_1 + 8 | 0;
        $0_1 = HEAPU8[$6_1 + 65 | 0] << 2;
        $45($5_1, HEAP32[$0_1 + 1059248 >> 2], HEAP32[$0_1 + 1059204 >> 2]);
        $0_1 = HEAP32[$11_1 + 16 >> 2];
        if (($0_1 | 0) == HEAP32[$11_1 + 8 >> 2]) {
         $2($5_1, $0_1, 1, 1, 1)
        }
        HEAP8[$0_1 + HEAP32[$11_1 + 12 >> 2] | 0] = 44;
        HEAP32[$11_1 + 16 >> 2] = $0_1 + 1;
        $5_1 = $11_1 + 8 | 0;
        $40($5_1, $2_1);
        $0_1 = HEAP32[$11_1 + 16 >> 2];
        if (($0_1 | 0) == HEAP32[$11_1 + 8 >> 2]) {
         $2($5_1, $0_1, 1, 1, 1)
        }
        HEAP8[$0_1 + HEAP32[$11_1 + 12 >> 2] | 0] = 44;
        HEAP32[$11_1 + 16 >> 2] = $0_1 + 1;
        $5_1 = $11_1 + 8 | 0;
        $40($5_1, $3_1);
        $0_1 = HEAP32[$11_1 + 16 >> 2];
        if (($0_1 | 0) == HEAP32[$11_1 + 8 >> 2]) {
         $2($5_1, $0_1, 1, 1, 1)
        }
        HEAP8[$0_1 + HEAP32[$11_1 + 12 >> 2] | 0] = 44;
        HEAP32[$11_1 + 16 >> 2] = $0_1 + 1;
        $5_1 = $11_1 + 8 | 0;
        $40($5_1, HEAPF32[$6_1 + 12 >> 2]);
        $0_1 = HEAP32[$11_1 + 16 >> 2];
        if (($0_1 | 0) == HEAP32[$11_1 + 8 >> 2]) {
         $2($5_1, $0_1, 1, 1, 1)
        }
        HEAP8[$0_1 + HEAP32[$11_1 + 12 >> 2] | 0] = 44;
        HEAP32[$11_1 + 16 >> 2] = $0_1 + 1;
        $5_1 = $11_1 + 8 | 0;
        $40($5_1, HEAPF32[$6_1 + 16 >> 2]);
        $0_1 = HEAP32[$11_1 + 16 >> 2];
        if (($0_1 | 0) == HEAP32[$11_1 + 8 >> 2]) {
         $2($5_1, $0_1, 1, 1, 1)
        }
        HEAP8[$0_1 + HEAP32[$11_1 + 12 >> 2] | 0] = 44;
        HEAP32[$11_1 + 16 >> 2] = $0_1 + 1;
        $14_1 = $11_1 + 8 | 0;
        $0_1 = HEAPF32[$6_1 + 36 >> 2] < Math_fround(0.0);
        $41($14_1, $0_1 ? -1 : 1, $0_1 ? -1 : 0);
        $0_1 = HEAP32[$11_1 + 16 >> 2];
        if (($0_1 | 0) == HEAP32[$11_1 + 8 >> 2]) {
         $2($14_1, $0_1, 1, 1, 1)
        }
        HEAP8[$0_1 + HEAP32[$11_1 + 12 >> 2] | 0] = 44;
        HEAP32[$11_1 + 16 >> 2] = $0_1 + 1;
        $5_1 = $11_1 + 8 | 0;
        $0_1 = HEAP32[$6_1 + 52 >> 2];
        $41($5_1, $0_1, $0_1 >> 31);
        $0_1 = HEAP32[$11_1 + 16 >> 2];
        if (($0_1 | 0) == HEAP32[$11_1 + 8 >> 2]) {
         $2($5_1, $0_1, 1, 1, 1)
        }
        HEAP8[$0_1 + HEAP32[$11_1 + 12 >> 2] | 0] = 44;
        HEAP32[$11_1 + 16 >> 2] = $0_1 + 1;
        $5_1 = $11_1 + 8 | 0;
        $41($5_1, HEAPU8[$6_1 - -64 | 0], 0);
        $0_1 = HEAP32[$11_1 + 16 >> 2];
        if (($0_1 | 0) == HEAP32[$11_1 + 8 >> 2]) {
         $2($5_1, $0_1, 1, 1, 1)
        }
        HEAP8[$0_1 + HEAP32[$11_1 + 12 >> 2] | 0] = 44;
        HEAP32[$11_1 + 16 >> 2] = $0_1 + 1;
        $0_1 = HEAP32[$6_1 + 48 >> 2];
        $6_1 = $11_1 + 8 | 0;
        $41($6_1, $0_1, 0);
        $0_1 = HEAP32[$11_1 + 16 >> 2];
        if (HEAP32[$11_1 + 8 >> 2] - $0_1 >>> 0 <= 1) {
         $2($6_1, $0_1, 2, 1, 1);
         $0_1 = HEAP32[$11_1 + 16 >> 2];
        }
        $6_1 = HEAP32[$11_1 + 12 >> 2] + $0_1 | 0;
        HEAP8[$6_1 | 0] = 93;
        HEAP8[$6_1 + 1 | 0] = 44;
        $0_1 = $0_1 + 2 | 0;
        HEAP32[$11_1 + 16 >> 2] = $0_1;
       }
       $30_1 = $30_1 + 1 | 0;
       $18_1 = $30_1 ? $18_1 : $18_1 + 1 | 0;
       $1_1 = $1_1 + 72 | 0;
       if (($9_1 | 0) != ($1_1 | 0)) {
        continue
       }
       break;
      };
     }
     $1_1 = $11_1 + 8 | 0;
     $47($1_1, 93);
     $0_1 = HEAP32[$11_1 + 16 >> 2];
     if (($0_1 | 0) == HEAP32[$11_1 + 8 >> 2]) {
      $2($1_1, $0_1, 1, 1, 1)
     }
     HEAP8[$0_1 + HEAP32[$11_1 + 12 >> 2] | 0] = 44;
     HEAP32[$11_1 + 16 >> 2] = $0_1 + 1;
     $1_1 = $11_1 + 8 | 0;
     $1($1_1, 1054429, 2);
     $0_1 = HEAP32[$11_1 + 16 >> 2];
     if (($0_1 | 0) == HEAP32[$11_1 + 8 >> 2]) {
      $2($1_1, $0_1, 1, 1, 1)
     }
     $15_1 = $25_1 + 28 | 0;
     HEAP8[$0_1 + HEAP32[$11_1 + 12 >> 2] | 0] = 91;
     $6_1 = HEAP32[$4_1 + 368 >> 2];
     HEAP32[$4_1 + 368 >> 2] = 0;
     $1_1 = $0_1 + 1 | 0;
     HEAP32[$11_1 + 16 >> 2] = $1_1;
     $9_1 = HEAP32[$4_1 + 364 >> 2];
     HEAP32[$11_1 + 56 >> 2] = 0;
     HEAP32[$11_1 + 52 >> 2] = $6_1;
     HEAP32[$11_1 + 48 >> 2] = $4_1 + 360;
     $5_1 = $6_1 << 2;
     $0_1 = $5_1 + $9_1 | 0;
     HEAP32[$11_1 + 44 >> 2] = $0_1;
     $8_1 = $11_1;
     block289 : {
      block278 : {
       block277 : {
        if ($6_1) {
         while (1) {
          $6_1 = HEAP32[$9_1 >> 2];
          if (HEAP32[$8_1 + 8 >> 2] == ($1_1 | 0)) {
           $2($8_1 + 8 | 0, $1_1, 1, 1, 1)
          }
          HEAP8[HEAP32[$8_1 + 12 >> 2] + $1_1 | 0] = 91;
          HEAP32[$8_1 + 16 >> 2] = $1_1 + 1;
          $18_1 = $8_1 + 8 | 0;
          $41($18_1, $6_1, 0);
          $1_1 = HEAP32[$8_1 + 16 >> 2];
          if (($1_1 | 0) == HEAP32[$8_1 + 8 >> 2]) {
           $2($18_1, $1_1, 1, 1, 1)
          }
          HEAP8[$1_1 + HEAP32[$8_1 + 12 >> 2] | 0] = 44;
          HEAP32[$8_1 + 16 >> 2] = $1_1 + 1;
          $1_1 = HEAP32[$4_1 + 176 >> 2];
          if ($1_1 >>> 0 <= $6_1 >>> 0) {
           break block277
          }
          $1_1 = HEAPU8[(HEAP32[$4_1 + 172 >> 2] + Math_imul($6_1, 28) | 0) + 25 | 0];
          $6_1 = $8_1 + 8 | 0;
          $41($6_1, $1_1, 0);
          $9_1 = $9_1 + 4 | 0;
          $1_1 = HEAP32[$8_1 + 16 >> 2];
          if (HEAP32[$8_1 + 8 >> 2] - $1_1 >>> 0 <= 1) {
           $2($6_1, $1_1, 2, 1, 1);
           $1_1 = HEAP32[$8_1 + 16 >> 2];
          }
          $6_1 = HEAP32[$8_1 + 12 >> 2] + $1_1 | 0;
          HEAP8[$6_1 | 0] = 93;
          HEAP8[$6_1 + 1 | 0] = 44;
          $1_1 = $1_1 + 2 | 0;
          HEAP32[$8_1 + 16 >> 2] = $1_1;
          $5_1 = $5_1 - 4 | 0;
          if ($5_1) {
           continue
          }
          break;
         };
         $9_1 = $0_1;
        }
        HEAP32[$8_1 + 40 >> 2] = $9_1;
        $71($8_1 + 40 | 0);
        $1_1 = $8_1 + 8 | 0;
        $47($1_1, 93);
        $0_1 = HEAP32[$8_1 + 16 >> 2];
        if (($0_1 | 0) == HEAP32[$8_1 + 8 >> 2]) {
         $2($1_1, $0_1, 1, 1, 1)
        }
        HEAP8[$0_1 + HEAP32[$8_1 + 12 >> 2] | 0] = 44;
        HEAP32[$8_1 + 16 >> 2] = $0_1 + 1;
        $1_1 = $8_1 + 8 | 0;
        $0_1 = HEAP32[$4_1 + 184 >> 2];
        $0($1_1, 1054431, 4, $0_1, $0_1 + Math_imul(HEAP32[$4_1 + 188 >> 2], 24) | 0);
        $0_1 = HEAP32[$4_1 + 208 >> 2];
        $9_1 = $0_1;
        $18_1 = $0_1 + (HEAP32[$4_1 + 212 >> 2] << 4) | 0;
        $1($1_1, 1054435, 4);
        $6_1 = HEAP32[$1_1 + 8 >> 2];
        if (($6_1 | 0) == HEAP32[$1_1 >> 2]) {
         $2($1_1, $6_1, 1, 1, 1)
        }
        $0_1 = $6_1 + 1 | 0;
        HEAP32[$1_1 + 8 >> 2] = $0_1;
        $5_1 = HEAP32[$1_1 + 4 >> 2];
        HEAP8[$6_1 + $5_1 | 0] = 34;
        if (($9_1 | 0) != ($18_1 | 0)) {
         while (1) {
          $6_1 = HEAPU8[$9_1 + 13 | 0];
          if (HEAP32[$1_1 >> 2] == ($0_1 | 0)) {
           $2($1_1, $0_1, 1, 1, 1);
           $5_1 = HEAP32[$1_1 + 4 >> 2];
          }
          HEAP8[$0_1 + $5_1 | 0] = $6_1 ? 49 : 48;
          $0_1 = $0_1 + 1 | 0;
          HEAP32[$1_1 + 8 >> 2] = $0_1;
          $9_1 = $9_1 + 16 | 0;
          if (($18_1 | 0) != ($9_1 | 0)) {
           continue
          }
          break;
         }
        }
        if (HEAP32[$1_1 >> 2] - $0_1 >>> 0 <= 1) {
         $2($1_1, $0_1, 2, 1, 1);
         $0_1 = HEAP32[$1_1 + 8 >> 2];
        }
        HEAP32[$1_1 + 8 >> 2] = $0_1 + 2;
        $0_1 = HEAP32[$1_1 + 4 >> 2] + $0_1 | 0;
        HEAP8[$0_1 | 0] = 34;
        HEAP8[$0_1 + 1 | 0] = 44;
        $0_1 = HEAP32[$4_1 + 196 >> 2];
        $0($1_1, 1054439, 3, $0_1, $0_1 + Math_imul(HEAP32[$4_1 + 200 >> 2], 24) | 0);
        $0_1 = HEAP32[$4_1 + 244 >> 2];
        $0($1_1, 1054442, 3, $0_1, $0_1 + Math_imul(HEAP32[$4_1 + 248 >> 2], 24) | 0);
        $0_1 = HEAP32[$4_1 + 280 >> 2];
        $9_1 = $0_1;
        $18_1 = $0_1 + Math_imul(HEAP32[$4_1 + 284 >> 2], 20) | 0;
        $1($1_1, 1054445, 3);
        $6_1 = HEAP32[$1_1 + 8 >> 2];
        if (($6_1 | 0) == HEAP32[$1_1 >> 2]) {
         $2($1_1, $6_1, 1, 1, 1)
        }
        $0_1 = $6_1 + 1 | 0;
        HEAP32[$1_1 + 8 >> 2] = $0_1;
        $5_1 = HEAP32[$1_1 + 4 >> 2];
        HEAP8[$6_1 + $5_1 | 0] = 34;
        if (($9_1 | 0) != ($18_1 | 0)) {
         while (1) {
          $6_1 = HEAPU8[$9_1 + 16 | 0];
          if (HEAP32[$1_1 >> 2] == ($0_1 | 0)) {
           $2($1_1, $0_1, 1, 1, 1);
           $5_1 = HEAP32[$1_1 + 4 >> 2];
          }
          HEAP8[$0_1 + $5_1 | 0] = $6_1 ? 49 : 48;
          $0_1 = $0_1 + 1 | 0;
          HEAP32[$1_1 + 8 >> 2] = $0_1;
          $9_1 = $9_1 + 20 | 0;
          if (($18_1 | 0) != ($9_1 | 0)) {
           continue
          }
          break;
         }
        }
        if (HEAP32[$1_1 >> 2] - $0_1 >>> 0 <= 1) {
         $2($1_1, $0_1, 2, 1, 1);
         $0_1 = HEAP32[$1_1 + 8 >> 2];
        }
        HEAP32[$1_1 + 8 >> 2] = $0_1 + 2;
        $0_1 = HEAP32[$1_1 + 4 >> 2] + $0_1 | 0;
        HEAP8[$0_1 | 0] = 34;
        HEAP8[$0_1 + 1 | 0] = 44;
        $0_1 = HEAP32[$4_1 + 268 >> 2];
        $9_1 = $0_1;
        $18_1 = $0_1 + Math_imul(HEAP32[$4_1 + 272 >> 2], 52) | 0;
        $1($1_1, 1054448, 3);
        $6_1 = HEAP32[$1_1 + 8 >> 2];
        if (($6_1 | 0) == HEAP32[$1_1 >> 2]) {
         $2($1_1, $6_1, 1, 1, 1)
        }
        $0_1 = $6_1 + 1 | 0;
        HEAP32[$1_1 + 8 >> 2] = $0_1;
        $5_1 = HEAP32[$1_1 + 4 >> 2];
        HEAP8[$6_1 + $5_1 | 0] = 34;
        if (($9_1 | 0) != ($18_1 | 0)) {
         while (1) {
          $6_1 = HEAPU8[$9_1 + 48 | 0];
          if (HEAP32[$1_1 >> 2] == ($0_1 | 0)) {
           $2($1_1, $0_1, 1, 1, 1);
           $5_1 = HEAP32[$1_1 + 4 >> 2];
          }
          HEAP8[$0_1 + $5_1 | 0] = ($6_1 | 0) == 2 ? 49 : 48;
          $0_1 = $0_1 + 1 | 0;
          HEAP32[$1_1 + 8 >> 2] = $0_1;
          $9_1 = $9_1 + 52 | 0;
          if (($18_1 | 0) != ($9_1 | 0)) {
           continue
          }
          break;
         }
        }
        if (HEAP32[$1_1 >> 2] - $0_1 >>> 0 <= 1) {
         $2($1_1, $0_1, 2, 1, 1);
         $0_1 = HEAP32[$1_1 + 8 >> 2];
        }
        HEAP32[$1_1 + 8 >> 2] = $0_1 + 2;
        $0_1 = HEAP32[$1_1 + 4 >> 2] + $0_1 | 0;
        HEAP8[$0_1 | 0] = 34;
        HEAP8[$0_1 + 1 | 0] = 44;
        $1($1_1, 1054451, 8);
        $0_1 = HEAP32[$8_1 + 16 >> 2];
        if (($0_1 | 0) == HEAP32[$8_1 + 8 >> 2]) {
         $2($1_1, $0_1, 1, 1, 1)
        }
        HEAP8[$0_1 + HEAP32[$8_1 + 12 >> 2] | 0] = 91;
        HEAP32[$8_1 + 16 >> 2] = $0_1 + 1;
        $0_1 = HEAP32[$4_1 + 260 >> 2];
        if ($0_1) {
         $9_1 = Math_imul($0_1, 52);
         $1_1 = HEAP32[$4_1 + 256 >> 2] + 44 | 0;
         while (1) {
          $6_1 = $8_1 + 8 | 0;
          $41($6_1, HEAP32[$1_1 >> 2], 0);
          $0_1 = HEAP32[$8_1 + 16 >> 2];
          if (($0_1 | 0) == HEAP32[$8_1 + 8 >> 2]) {
           $2($6_1, $0_1, 1, 1, 1)
          }
          HEAP8[$0_1 + HEAP32[$8_1 + 12 >> 2] | 0] = 44;
          HEAP32[$8_1 + 16 >> 2] = $0_1 + 1;
          $1_1 = $1_1 + 52 | 0;
          $9_1 = $9_1 - 52 | 0;
          if ($9_1) {
           continue
          }
          break;
         };
        }
        $1_1 = $8_1 + 8 | 0;
        $47($1_1, 93);
        $0_1 = HEAP32[$8_1 + 16 >> 2];
        if (($0_1 | 0) == HEAP32[$8_1 + 8 >> 2]) {
         $2($1_1, $0_1, 1, 1, 1)
        }
        HEAP8[$0_1 + HEAP32[$8_1 + 12 >> 2] | 0] = 44;
        HEAP32[$8_1 + 16 >> 2] = $0_1 + 1;
        $1_1 = $8_1 + 8 | 0;
        $1($1_1, 1054459, 4);
        $0_1 = HEAP32[$8_1 + 16 >> 2];
        if (($0_1 | 0) == HEAP32[$8_1 + 8 >> 2]) {
         $2($1_1, $0_1, 1, 1, 1)
        }
        HEAP8[$0_1 + HEAP32[$8_1 + 12 >> 2] | 0] = 91;
        HEAP32[$8_1 + 16 >> 2] = $0_1 + 1;
        $0_1 = HEAP32[$4_1 + 260 >> 2];
        if ($0_1) {
         $5_1 = HEAP32[$4_1 + 256 >> 2];
         $24_1 = $5_1 + Math_imul($0_1, 52) | 0;
         while (1) {
          $30_1 = 0;
          $18_1 = 0;
          $0_1 = HEAP32[$5_1 + 20 >> 2];
          if ($0_1) {
           $9_1 = $0_1 << 3;
           $1_1 = HEAP32[$5_1 + 16 >> 2] + 5 | 0;
           $0_1 = 0;
           while (1) {
            $17_1 = HEAPU8[$1_1 | 0];
            $14_1 = $0_1 & 31;
            if (($0_1 & 63) >>> 0 >= 32) {
             $6_1 = 1 << $14_1;
             $14_1 = 0;
            } else {
             $29_1 = 1 << $14_1;
             $6_1 = $29_1 - 1 & 1 >>> 32 - $14_1;
             $14_1 = $29_1;
            }
            $14_1 = $17_1 ? $14_1 : 0;
            $30_1 = $14_1 | $30_1;
            $18_1 = $18_1 | ($17_1 ? $6_1 : 0);
            $1_1 = $1_1 + 8 | 0;
            $0_1 = $0_1 + 1 | 0;
            $9_1 = $9_1 - 8 | 0;
            if ($9_1) {
             continue
            }
            break;
           };
          }
          $1_1 = $8_1 + 8 | 0;
          $41($1_1, $30_1, $18_1);
          $0_1 = HEAP32[$8_1 + 16 >> 2];
          if (($0_1 | 0) == HEAP32[$8_1 + 8 >> 2]) {
           $2($1_1, $0_1, 1, 1, 1)
          }
          HEAP8[$0_1 + HEAP32[$8_1 + 12 >> 2] | 0] = 44;
          HEAP32[$8_1 + 16 >> 2] = $0_1 + 1;
          $5_1 = $5_1 + 52 | 0;
          if (($24_1 | 0) != ($5_1 | 0)) {
           continue
          }
          break;
         };
        }
        $1_1 = $8_1 + 8 | 0;
        $47($1_1, 93);
        $0_1 = HEAP32[$8_1 + 16 >> 2];
        if (($0_1 | 0) == HEAP32[$8_1 + 8 >> 2]) {
         $2($1_1, $0_1, 1, 1, 1)
        }
        HEAP8[$0_1 + HEAP32[$8_1 + 12 >> 2] | 0] = 44;
        HEAP32[$8_1 + 16 >> 2] = $0_1 + 1;
        $6_1 = $8_1 + 8 | 0;
        $1($6_1, 1054463, 5);
        block279 : {
         if (HEAP32[$4_1 >> 2] == 1) {
          $0_1 = HEAP32[$4_1 + 4 >> 2];
          $1_1 = HEAP32[$4_1 + 272 >> 2];
          if ($0_1 >>> 0 >= $1_1 >>> 0) {
           break block278
          }
          $9_1 = HEAP32[$4_1 + 268 >> 2];
          $1_1 = HEAP32[$8_1 + 16 >> 2];
          if (($1_1 | 0) == HEAP32[$8_1 + 8 >> 2]) {
           $2($6_1, $1_1, 1, 1, 1)
          }
          HEAP8[$1_1 + HEAP32[$8_1 + 12 >> 2] | 0] = 91;
          HEAP32[$8_1 + 16 >> 2] = $1_1 + 1;
          $6_1 = $8_1 + 8 | 0;
          $41($6_1, $0_1, 0);
          $1_1 = HEAP32[$8_1 + 16 >> 2];
          if (($1_1 | 0) == HEAP32[$8_1 + 8 >> 2]) {
           $2($6_1, $1_1, 1, 1, 1)
          }
          HEAP8[$1_1 + HEAP32[$8_1 + 12 >> 2] | 0] = 44;
          HEAP32[$8_1 + 16 >> 2] = $1_1 + 1;
          $6_1 = $8_1 + 8 | 0;
          $1_1 = $9_1 + Math_imul($0_1, 52) | 0;
          $0_1 = HEAP32[$1_1 + 36 >> 2];
          $41($6_1, $0_1, $0_1 >> 31);
          $0_1 = HEAP32[$8_1 + 16 >> 2];
          if (($0_1 | 0) == HEAP32[$8_1 + 8 >> 2]) {
           $2($6_1, $0_1, 1, 1, 1)
          }
          HEAP8[$0_1 + HEAP32[$8_1 + 12 >> 2] | 0] = 44;
          HEAP32[$8_1 + 16 >> 2] = $0_1 + 1;
          $6_1 = $8_1 + 8 | 0;
          $41($6_1, HEAP32[$1_1 + 40 >> 2], 0);
          $1_1 = HEAP32[$8_1 + 16 >> 2];
          if (HEAP32[$8_1 + 8 >> 2] - $1_1 >>> 0 <= 1) {
           $2($6_1, $1_1, 2, 1, 1);
           $1_1 = HEAP32[$8_1 + 16 >> 2];
          }
          $0_1 = HEAP32[$8_1 + 12 >> 2] + $1_1 | 0;
          HEAP8[$0_1 | 0] = 93;
          HEAP8[$0_1 + 1 | 0] = 44;
          $0_1 = $1_1 + 2 | 0;
          break block279;
         }
         $1_1 = HEAP32[$8_1 + 16 >> 2];
         if (HEAP32[$8_1 + 8 >> 2] - $1_1 >>> 0 <= 4) {
          $2($8_1 + 8 | 0, $1_1, 5, 1, 1);
          $1_1 = HEAP32[$8_1 + 16 >> 2];
         }
         $0_1 = HEAP32[$8_1 + 12 >> 2] + $1_1 | 0;
         $6_1 = HEAPU8[1054417] | HEAPU8[1054418] << 8 | (HEAPU8[1054419] << 16 | HEAPU8[1054420] << 24);
         HEAP8[$0_1 | 0] = $6_1;
         HEAP8[$0_1 + 1 | 0] = $6_1 >>> 8;
         HEAP8[$0_1 + 2 | 0] = $6_1 >>> 16;
         HEAP8[$0_1 + 3 | 0] = $6_1 >>> 24;
         HEAP8[$0_1 + 4 | 0] = HEAPU8[1054421];
         $0_1 = $1_1 + 5 | 0;
        }
        HEAP32[$8_1 + 16 >> 2] = $0_1;
        $1_1 = $8_1 + 8 | 0;
        $1($1_1, 1054484, 4);
        $0_1 = HEAP32[$8_1 + 16 >> 2];
        if (($0_1 | 0) == HEAP32[$8_1 + 8 >> 2]) {
         $2($1_1, $0_1, 1, 1, 1)
        }
        HEAP8[$0_1 + HEAP32[$8_1 + 12 >> 2] | 0] = 91;
        $0_1 = $0_1 + 1 | 0;
        HEAP32[$8_1 + 16 >> 2] = $0_1;
        $6_1 = HEAP32[$4_1 + 308 >> 2];
        if ($6_1) {
         $1_1 = HEAP32[$4_1 + 304 >> 2];
         $6_1 = $1_1 + Math_imul($6_1, 36) | 0;
         while (1) {
          if (HEAP32[$8_1 + 8 >> 2] == ($0_1 | 0)) {
           $2($8_1 + 8 | 0, $0_1, 1, 1, 1)
          }
          HEAP8[HEAP32[$8_1 + 12 >> 2] + $0_1 | 0] = 91;
          HEAP32[$8_1 + 16 >> 2] = $0_1 + 1;
          $9_1 = $8_1 + 8 | 0;
          $41($9_1, HEAP32[$1_1 >> 2], 0);
          $0_1 = HEAP32[$8_1 + 16 >> 2];
          if (($0_1 | 0) == HEAP32[$8_1 + 8 >> 2]) {
           $2($9_1, $0_1, 1, 1, 1)
          }
          HEAP8[$0_1 + HEAP32[$8_1 + 12 >> 2] | 0] = 44;
          HEAP32[$8_1 + 16 >> 2] = $0_1 + 1;
          $9_1 = $8_1 + 8 | 0;
          $0_1 = HEAPU8[$1_1 + 33 | 0] << 2;
          $45($9_1, HEAP32[$0_1 + 1059184 >> 2], HEAP32[$0_1 + 1059164 >> 2]);
          $0_1 = HEAP32[$8_1 + 16 >> 2];
          if (($0_1 | 0) == HEAP32[$8_1 + 8 >> 2]) {
           $2($9_1, $0_1, 1, 1, 1)
          }
          HEAP8[$0_1 + HEAP32[$8_1 + 12 >> 2] | 0] = 44;
          HEAP32[$8_1 + 16 >> 2] = $0_1 + 1;
          $9_1 = $8_1 + 8 | 0;
          $40($9_1, HEAPF32[$1_1 + 4 >> 2]);
          $0_1 = HEAP32[$8_1 + 16 >> 2];
          if (($0_1 | 0) == HEAP32[$8_1 + 8 >> 2]) {
           $2($9_1, $0_1, 1, 1, 1)
          }
          HEAP8[$0_1 + HEAP32[$8_1 + 12 >> 2] | 0] = 44;
          HEAP32[$8_1 + 16 >> 2] = $0_1 + 1;
          $9_1 = $8_1 + 8 | 0;
          $40($9_1, HEAPF32[$1_1 + 8 >> 2]);
          $0_1 = HEAP32[$8_1 + 16 >> 2];
          if (($0_1 | 0) == HEAP32[$8_1 + 8 >> 2]) {
           $2($9_1, $0_1, 1, 1, 1)
          }
          HEAP8[$0_1 + HEAP32[$8_1 + 12 >> 2] | 0] = 44;
          HEAP32[$8_1 + 16 >> 2] = $0_1 + 1;
          $9_1 = $8_1 + 8 | 0;
          $41($9_1, HEAPU8[$1_1 + 32 | 0], 0);
          $0_1 = HEAP32[$8_1 + 16 >> 2];
          if (($0_1 | 0) == HEAP32[$8_1 + 8 >> 2]) {
           $2($9_1, $0_1, 1, 1, 1)
          }
          HEAP8[$0_1 + HEAP32[$8_1 + 12 >> 2] | 0] = 44;
          HEAP32[$8_1 + 16 >> 2] = $0_1 + 1;
          $9_1 = $8_1 + 8 | 0;
          $0_1 = HEAP32[$1_1 + 20 >> 2];
          $41($9_1, $0_1, $0_1 >> 31);
          $0_1 = HEAP32[$8_1 + 16 >> 2];
          if (($0_1 | 0) == HEAP32[$8_1 + 8 >> 2]) {
           $2($9_1, $0_1, 1, 1, 1)
          }
          HEAP8[$0_1 + HEAP32[$8_1 + 12 >> 2] | 0] = 44;
          HEAP32[$8_1 + 16 >> 2] = $0_1 + 1;
          $9_1 = $8_1 + 8 | 0;
          $0_1 = HEAP32[$1_1 + 24 >> 2];
          $41($9_1, $0_1, $0_1 >> 31);
          $0_1 = HEAP32[$8_1 + 16 >> 2];
          if (($0_1 | 0) == HEAP32[$8_1 + 8 >> 2]) {
           $2($9_1, $0_1, 1, 1, 1)
          }
          HEAP8[$0_1 + HEAP32[$8_1 + 12 >> 2] | 0] = 44;
          HEAP32[$8_1 + 16 >> 2] = $0_1 + 1;
          $9_1 = $8_1 + 8 | 0;
          $40($9_1, HEAPF32[$1_1 + 28 >> 2]);
          $0_1 = HEAP32[$8_1 + 16 >> 2];
          if (($0_1 | 0) == HEAP32[$8_1 + 8 >> 2]) {
           $2($9_1, $0_1, 1, 1, 1)
          }
          HEAP8[$0_1 + HEAP32[$8_1 + 12 >> 2] | 0] = 44;
          HEAP32[$8_1 + 16 >> 2] = $0_1 + 1;
          $9_1 = $8_1 + 8 | 0;
          $40($9_1, HEAPF32[$1_1 + 12 >> 2]);
          $0_1 = HEAP32[$8_1 + 16 >> 2];
          if (HEAP32[$8_1 + 8 >> 2] - $0_1 >>> 0 <= 1) {
           $2($9_1, $0_1, 2, 1, 1);
           $0_1 = HEAP32[$8_1 + 16 >> 2];
          }
          $9_1 = HEAP32[$8_1 + 12 >> 2] + $0_1 | 0;
          HEAP8[$9_1 | 0] = 93;
          HEAP8[$9_1 + 1 | 0] = 44;
          $0_1 = $0_1 + 2 | 0;
          HEAP32[$8_1 + 16 >> 2] = $0_1;
          $1_1 = $1_1 + 36 | 0;
          if (($6_1 | 0) != ($1_1 | 0)) {
           continue
          }
          break;
         };
        }
        $1_1 = $8_1 + 8 | 0;
        $47($1_1, 93);
        $0_1 = HEAP32[$8_1 + 16 >> 2];
        if (($0_1 | 0) == HEAP32[$8_1 + 8 >> 2]) {
         $2($1_1, $0_1, 1, 1, 1)
        }
        HEAP8[$0_1 + HEAP32[$8_1 + 12 >> 2] | 0] = 44;
        HEAP32[$8_1 + 16 >> 2] = $0_1 + 1;
        $1_1 = $8_1 + 8 | 0;
        $1($1_1, 1054488, 2);
        $0_1 = HEAP32[$8_1 + 16 >> 2];
        if (($0_1 | 0) == HEAP32[$8_1 + 8 >> 2]) {
         $2($1_1, $0_1, 1, 1, 1)
        }
        HEAP8[$0_1 + HEAP32[$8_1 + 12 >> 2] | 0] = 91;
        $9_1 = HEAP32[$4_1 + 380 >> 2];
        HEAP32[$4_1 + 380 >> 2] = 0;
        $0_1 = $0_1 + 1 | 0;
        HEAP32[$8_1 + 16 >> 2] = $0_1;
        $1_1 = HEAP32[$4_1 + 376 >> 2];
        HEAP32[$8_1 + 56 >> 2] = 0;
        HEAP32[$8_1 + 52 >> 2] = $9_1;
        HEAP32[$8_1 + 48 >> 2] = $4_1 + 372;
        $6_1 = Math_imul($9_1, 12) + $1_1 | 0;
        HEAP32[$8_1 + 44 >> 2] = $6_1;
        if ($9_1) {
         while (1) {
          $9_1 = HEAPU8[$1_1 + 10 | 0];
          $18_1 = HEAPU8[$1_1 + 9 | 0];
          $5_1 = HEAPU8[$1_1 + 8 | 0];
          $2_1 = HEAPF32[$1_1 + 4 >> 2];
          $3_1 = HEAPF32[$1_1 >> 2];
          if (HEAP32[$8_1 + 8 >> 2] == ($0_1 | 0)) {
           $2($8_1 + 8 | 0, $0_1, 1, 1, 1)
          }
          HEAP8[HEAP32[$8_1 + 12 >> 2] + $0_1 | 0] = 91;
          HEAP32[$8_1 + 16 >> 2] = $0_1 + 1;
          $30_1 = $8_1 + 8 | 0;
          $41($30_1, $5_1, 0);
          $0_1 = HEAP32[$8_1 + 16 >> 2];
          if (($0_1 | 0) == HEAP32[$8_1 + 8 >> 2]) {
           $2($30_1, $0_1, 1, 1, 1)
          }
          HEAP8[$0_1 + HEAP32[$8_1 + 12 >> 2] | 0] = 44;
          HEAP32[$8_1 + 16 >> 2] = $0_1 + 1;
          $5_1 = $8_1 + 8 | 0;
          $40($5_1, $3_1);
          $0_1 = HEAP32[$8_1 + 16 >> 2];
          if (($0_1 | 0) == HEAP32[$8_1 + 8 >> 2]) {
           $2($5_1, $0_1, 1, 1, 1)
          }
          HEAP8[$0_1 + HEAP32[$8_1 + 12 >> 2] | 0] = 44;
          HEAP32[$8_1 + 16 >> 2] = $0_1 + 1;
          $5_1 = $8_1 + 8 | 0;
          $40($5_1, $2_1);
          $0_1 = HEAP32[$8_1 + 16 >> 2];
          if (($0_1 | 0) == HEAP32[$8_1 + 8 >> 2]) {
           $2($5_1, $0_1, 1, 1, 1)
          }
          HEAP8[$0_1 + HEAP32[$8_1 + 12 >> 2] | 0] = 44;
          HEAP32[$8_1 + 16 >> 2] = $0_1 + 1;
          $5_1 = $8_1 + 8 | 0;
          $41($5_1, $18_1, 0);
          $0_1 = HEAP32[$8_1 + 16 >> 2];
          if (($0_1 | 0) == HEAP32[$8_1 + 8 >> 2]) {
           $2($5_1, $0_1, 1, 1, 1)
          }
          HEAP8[$0_1 + HEAP32[$8_1 + 12 >> 2] | 0] = 44;
          HEAP32[$8_1 + 16 >> 2] = $0_1 + 1;
          $18_1 = $8_1 + 8 | 0;
          $41($18_1, $9_1, 0);
          $0_1 = HEAP32[$8_1 + 16 >> 2];
          if (HEAP32[$8_1 + 8 >> 2] - $0_1 >>> 0 <= 1) {
           $2($18_1, $0_1, 2, 1, 1);
           $0_1 = HEAP32[$8_1 + 16 >> 2];
          }
          $9_1 = HEAP32[$8_1 + 12 >> 2] + $0_1 | 0;
          HEAP8[$9_1 | 0] = 93;
          HEAP8[$9_1 + 1 | 0] = 44;
          $0_1 = $0_1 + 2 | 0;
          HEAP32[$8_1 + 16 >> 2] = $0_1;
          $1_1 = $1_1 + 12 | 0;
          if (($6_1 | 0) != ($1_1 | 0)) {
           continue
          }
          break;
         };
         $1_1 = $6_1;
        }
        HEAP32[$8_1 + 40 >> 2] = $1_1;
        $72($8_1 + 40 | 0);
        $1_1 = $8_1 + 8 | 0;
        $47($1_1, 93);
        $0_1 = HEAP32[$8_1 + 16 >> 2];
        if (($0_1 | 0) == HEAP32[$8_1 + 8 >> 2]) {
         $2($1_1, $0_1, 1, 1, 1)
        }
        HEAP8[$0_1 + HEAP32[$8_1 + 12 >> 2] | 0] = 44;
        HEAP32[$8_1 + 16 >> 2] = $0_1 + 1;
        $1_1 = $8_1 + 8 | 0;
        $1($1_1, 1054490, 2);
        $0_1 = HEAP32[$8_1 + 16 >> 2];
        if (($0_1 | 0) == HEAP32[$8_1 + 8 >> 2]) {
         $2($1_1, $0_1, 1, 1, 1)
        }
        HEAP8[$0_1 + HEAP32[$8_1 + 12 >> 2] | 0] = 91;
        $6_1 = HEAP32[$4_1 + 392 >> 2];
        HEAP32[$4_1 + 392 >> 2] = 0;
        HEAP32[$8_1 + 16 >> 2] = $0_1 + 1;
        $1_1 = HEAP32[$4_1 + 388 >> 2];
        HEAP32[$8_1 + 36 >> 2] = 0;
        HEAP32[$8_1 + 32 >> 2] = $6_1;
        HEAP32[$8_1 + 28 >> 2] = $4_1 + 384;
        $0_1 = Math_imul($6_1, 24) + $1_1 | 0;
        HEAP32[$8_1 + 24 >> 2] = $0_1;
        block280 : {
         if (!$6_1) {
          break block280
         }
         $18_1 = $8_1 + 44 | 0;
         block281 : {
          while (1) {
           $9_1 = HEAP32[$1_1 >> 2];
           if (($9_1 | 0) == -1) {
            break block281
           }
           $6_1 = $1_1 + 4 | 0;
           $5_1 = HEAP32[$6_1 >> 2];
           $6_1 = HEAP32[$6_1 + 4 >> 2];
           HEAP32[$18_1 >> 2] = $5_1;
           HEAP32[$18_1 + 4 >> 2] = $6_1;
           $6_1 = $1_1 + 12 | 0;
           $5_1 = HEAP32[$6_1 >> 2];
           $6_1 = HEAP32[$6_1 + 4 >> 2];
           HEAP32[$18_1 + 8 >> 2] = $5_1;
           HEAP32[$18_1 + 12 >> 2] = $6_1;
           HEAP32[$18_1 + 16 >> 2] = HEAP32[$1_1 + 20 >> 2];
           HEAP32[$8_1 + 40 >> 2] = $9_1;
           $6_1 = HEAP32[$8_1 + 16 >> 2];
           if (($6_1 | 0) == HEAP32[$8_1 + 8 >> 2]) {
            $2($8_1 + 8 | 0, $6_1, 1, 1, 1)
           }
           HEAP8[$6_1 + HEAP32[$8_1 + 12 >> 2] | 0] = 91;
           HEAP32[$8_1 + 16 >> 2] = $6_1 + 1;
           $9_1 = $8_1 + 8 | 0;
           $40($9_1, HEAPF32[$8_1 + 52 >> 2]);
           $6_1 = HEAP32[$8_1 + 16 >> 2];
           if (($6_1 | 0) == HEAP32[$8_1 + 8 >> 2]) {
            $2($9_1, $6_1, 1, 1, 1)
           }
           HEAP8[$6_1 + HEAP32[$8_1 + 12 >> 2] | 0] = 44;
           HEAP32[$8_1 + 16 >> 2] = $6_1 + 1;
           $9_1 = $8_1 + 8 | 0;
           $40($9_1, HEAPF32[$8_1 + 56 >> 2]);
           $6_1 = HEAP32[$8_1 + 16 >> 2];
           if (($6_1 | 0) == HEAP32[$8_1 + 8 >> 2]) {
            $2($9_1, $6_1, 1, 1, 1)
           }
           HEAP8[$6_1 + HEAP32[$8_1 + 12 >> 2] | 0] = 44;
           HEAP32[$8_1 + 16 >> 2] = $6_1 + 1;
           $9_1 = $8_1 + 8 | 0;
           $41($9_1, HEAPU8[$8_1 + 60 | 0], 0);
           $6_1 = HEAP32[$8_1 + 16 >> 2];
           if (($6_1 | 0) == HEAP32[$8_1 + 8 >> 2]) {
            $2($9_1, $6_1, 1, 1, 1)
           }
           HEAP8[$6_1 + HEAP32[$8_1 + 12 >> 2] | 0] = 44;
           HEAP32[$8_1 + 16 >> 2] = $6_1 + 1;
           $6_1 = $8_1 + 8 | 0;
           $45($6_1, HEAP32[$8_1 + 44 >> 2], HEAP32[$8_1 + 48 >> 2]);
           $9_1 = HEAP32[$8_1 + 16 >> 2];
           if (HEAP32[$8_1 + 8 >> 2] - $9_1 >>> 0 <= 1) {
            $2($6_1, $9_1, 2, 1, 1);
            $9_1 = HEAP32[$8_1 + 16 >> 2];
           }
           $6_1 = HEAP32[$8_1 + 12 >> 2] + $9_1 | 0;
           HEAP8[$6_1 | 0] = 93;
           HEAP8[$6_1 + 1 | 0] = 44;
           HEAP32[$8_1 + 16 >> 2] = $9_1 + 2;
           $10($8_1 + 40 | 0, 1, 1);
           $1_1 = $1_1 + 24 | 0;
           if (($0_1 | 0) != ($1_1 | 0)) {
            continue
           }
           break;
          };
          $1_1 = $0_1;
          break block280;
         }
         $1_1 = $1_1 + 24 | 0;
        }
        HEAP32[$8_1 + 20 >> 2] = $1_1;
        $0_1 = $8_1 + 20 | 0;
        $6_1 = HEAP32[$0_1 + 4 >> 2];
        $9_1 = HEAP32[$0_1 >> 2];
        HEAP32[$0_1 >> 2] = 4;
        HEAP32[$0_1 + 4 >> 2] = 4;
        $17_1 = ($6_1 - $9_1 >>> 0) / 24 | 0;
        $1_1 = HEAP32[$0_1 + 8 >> 2];
        block282 : {
         block283 : {
          if (($6_1 | 0) == ($9_1 | 0)) {
           $6_1 = HEAP32[$0_1 + 16 >> 2];
           if (!$6_1) {
            break block282
           }
           $9_1 = HEAP32[$0_1 + 12 >> 2];
           $0_1 = HEAP32[$1_1 + 8 >> 2];
           if (($9_1 | 0) == ($0_1 | 0)) {
            break block283
           }
           $18_1 = Math_imul($6_1, 24);
           if (!$18_1) {
            break block283
           }
           $5_1 = HEAP32[$1_1 + 4 >> 2];
           $159($5_1 + Math_imul($0_1, 24) | 0, $5_1 + Math_imul($9_1, 24) | 0, $18_1);
           break block283;
          }
          while (1) {
           $10($9_1, 1, 1);
           $9_1 = $9_1 + 24 | 0;
           $17_1 = $17_1 - 1 | 0;
           if ($17_1) {
            continue
           }
           break;
          };
          $6_1 = HEAP32[$0_1 + 16 >> 2];
          if (!$6_1) {
           break block282
          }
          $9_1 = HEAP32[$0_1 + 12 >> 2];
          $0_1 = HEAP32[$1_1 + 8 >> 2];
          block284 : {
           if (($9_1 | 0) == ($0_1 | 0)) {
            break block284
           }
           $18_1 = Math_imul($6_1, 24);
           if (!$18_1) {
            break block284
           }
           $5_1 = HEAP32[$1_1 + 4 >> 2];
           $159($5_1 + Math_imul($0_1, 24) | 0, $5_1 + Math_imul($9_1, 24) | 0, $18_1);
          }
          HEAP32[$1_1 + 8 >> 2] = $0_1 + $6_1;
          break block282;
         }
         HEAP32[$1_1 + 8 >> 2] = $0_1 + $6_1;
        }
        $1_1 = $8_1 + 8 | 0;
        $47($1_1, 93);
        $0_1 = HEAP32[$8_1 + 16 >> 2];
        if (($0_1 | 0) == HEAP32[$8_1 + 8 >> 2]) {
         $2($1_1, $0_1, 1, 1, 1)
        }
        HEAP8[$0_1 + HEAP32[$8_1 + 12 >> 2] | 0] = 44;
        HEAP32[$8_1 + 16 >> 2] = $0_1 + 1;
        $1_1 = $8_1 + 8 | 0;
        $1($1_1, 1054492, 2);
        $0_1 = HEAP32[$8_1 + 16 >> 2];
        if (($0_1 | 0) == HEAP32[$8_1 + 8 >> 2]) {
         $2($1_1, $0_1, 1, 1, 1)
        }
        HEAP8[$0_1 + HEAP32[$8_1 + 12 >> 2] | 0] = 91;
        $9_1 = HEAP32[$4_1 + 332 >> 2];
        HEAP32[$4_1 + 332 >> 2] = 0;
        $0_1 = $0_1 + 1 | 0;
        HEAP32[$8_1 + 16 >> 2] = $0_1;
        $1_1 = HEAP32[$4_1 + 328 >> 2];
        HEAP32[$8_1 + 56 >> 2] = 0;
        HEAP32[$8_1 + 52 >> 2] = $9_1;
        HEAP32[$8_1 + 48 >> 2] = $4_1 + 324;
        $6_1 = Math_imul($9_1, 12) + $1_1 | 0;
        HEAP32[$8_1 + 44 >> 2] = $6_1;
        if ($9_1) {
         while (1) {
          $9_1 = HEAPU8[$1_1 + 8 | 0];
          $18_1 = HEAP32[$1_1 + 4 >> 2];
          $5_1 = HEAP32[$1_1 >> 2];
          if (HEAP32[$8_1 + 8 >> 2] == ($0_1 | 0)) {
           $2($8_1 + 8 | 0, $0_1, 1, 1, 1)
          }
          HEAP8[HEAP32[$8_1 + 12 >> 2] + $0_1 | 0] = 91;
          HEAP32[$8_1 + 16 >> 2] = $0_1 + 1;
          $30_1 = $8_1 + 8 | 0;
          $41($30_1, $5_1, 0);
          $0_1 = HEAP32[$8_1 + 16 >> 2];
          if (($0_1 | 0) == HEAP32[$8_1 + 8 >> 2]) {
           $2($30_1, $0_1, 1, 1, 1)
          }
          HEAP8[$0_1 + HEAP32[$8_1 + 12 >> 2] | 0] = 44;
          HEAP32[$8_1 + 16 >> 2] = $0_1 + 1;
          $5_1 = $8_1 + 8 | 0;
          $41($5_1, $18_1, 0);
          $0_1 = HEAP32[$8_1 + 16 >> 2];
          if (($0_1 | 0) == HEAP32[$8_1 + 8 >> 2]) {
           $2($5_1, $0_1, 1, 1, 1)
          }
          HEAP8[$0_1 + HEAP32[$8_1 + 12 >> 2] | 0] = 44;
          HEAP32[$8_1 + 16 >> 2] = $0_1 + 1;
          $18_1 = $8_1 + 8 | 0;
          $41($18_1, $9_1, 0);
          $0_1 = HEAP32[$8_1 + 16 >> 2];
          if (HEAP32[$8_1 + 8 >> 2] - $0_1 >>> 0 <= 1) {
           $2($18_1, $0_1, 2, 1, 1);
           $0_1 = HEAP32[$8_1 + 16 >> 2];
          }
          $9_1 = HEAP32[$8_1 + 12 >> 2] + $0_1 | 0;
          HEAP8[$9_1 | 0] = 93;
          HEAP8[$9_1 + 1 | 0] = 44;
          $0_1 = $0_1 + 2 | 0;
          HEAP32[$8_1 + 16 >> 2] = $0_1;
          $1_1 = $1_1 + 12 | 0;
          if (($6_1 | 0) != ($1_1 | 0)) {
           continue
          }
          break;
         };
         $1_1 = $6_1;
        }
        HEAP32[$8_1 + 40 >> 2] = $1_1;
        $72($8_1 + 40 | 0);
        $1_1 = $8_1 + 8 | 0;
        $47($1_1, 93);
        $0_1 = HEAP32[$8_1 + 16 >> 2];
        if (($0_1 | 0) == HEAP32[$8_1 + 8 >> 2]) {
         $2($1_1, $0_1, 1, 1, 1)
        }
        HEAP8[$0_1 + HEAP32[$8_1 + 12 >> 2] | 0] = 44;
        HEAP32[$8_1 + 16 >> 2] = $0_1 + 1;
        $1_1 = $8_1 + 8 | 0;
        $1($1_1, 1054494, 2);
        $0_1 = HEAP32[$8_1 + 16 >> 2];
        if (($0_1 | 0) == HEAP32[$8_1 + 8 >> 2]) {
         $2($1_1, $0_1, 1, 1, 1)
        }
        HEAP8[$0_1 + HEAP32[$8_1 + 12 >> 2] | 0] = 91;
        $9_1 = HEAP32[$4_1 + 344 >> 2];
        HEAP32[$4_1 + 344 >> 2] = 0;
        $0_1 = $0_1 + 1 | 0;
        HEAP32[$8_1 + 16 >> 2] = $0_1;
        $1_1 = HEAP32[$4_1 + 340 >> 2];
        HEAP32[$8_1 + 56 >> 2] = 0;
        HEAP32[$8_1 + 52 >> 2] = $9_1;
        HEAP32[$8_1 + 48 >> 2] = $4_1 + 336;
        $6_1 = Math_imul($9_1, 12) + $1_1 | 0;
        HEAP32[$8_1 + 44 >> 2] = $6_1;
        if ($9_1) {
         while (1) {
          $9_1 = HEAPU8[$1_1 + 8 | 0];
          $18_1 = HEAP32[$1_1 + 4 >> 2];
          $5_1 = HEAP32[$1_1 >> 2];
          if (HEAP32[$8_1 + 8 >> 2] == ($0_1 | 0)) {
           $2($8_1 + 8 | 0, $0_1, 1, 1, 1)
          }
          HEAP8[HEAP32[$8_1 + 12 >> 2] + $0_1 | 0] = 91;
          HEAP32[$8_1 + 16 >> 2] = $0_1 + 1;
          $30_1 = $8_1 + 8 | 0;
          $41($30_1, $5_1, 0);
          $0_1 = HEAP32[$8_1 + 16 >> 2];
          if (($0_1 | 0) == HEAP32[$8_1 + 8 >> 2]) {
           $2($30_1, $0_1, 1, 1, 1)
          }
          HEAP8[$0_1 + HEAP32[$8_1 + 12 >> 2] | 0] = 44;
          HEAP32[$8_1 + 16 >> 2] = $0_1 + 1;
          $5_1 = $8_1 + 8 | 0;
          $41($5_1, $18_1, 0);
          $0_1 = HEAP32[$8_1 + 16 >> 2];
          if (($0_1 | 0) == HEAP32[$8_1 + 8 >> 2]) {
           $2($5_1, $0_1, 1, 1, 1)
          }
          HEAP8[$0_1 + HEAP32[$8_1 + 12 >> 2] | 0] = 44;
          HEAP32[$8_1 + 16 >> 2] = $0_1 + 1;
          $18_1 = $8_1 + 8 | 0;
          $41($18_1, $9_1, 0);
          $0_1 = HEAP32[$8_1 + 16 >> 2];
          if (HEAP32[$8_1 + 8 >> 2] - $0_1 >>> 0 <= 1) {
           $2($18_1, $0_1, 2, 1, 1);
           $0_1 = HEAP32[$8_1 + 16 >> 2];
          }
          $9_1 = HEAP32[$8_1 + 12 >> 2] + $0_1 | 0;
          HEAP8[$9_1 | 0] = 93;
          HEAP8[$9_1 + 1 | 0] = 44;
          $0_1 = $0_1 + 2 | 0;
          HEAP32[$8_1 + 16 >> 2] = $0_1;
          $1_1 = $1_1 + 12 | 0;
          if (($6_1 | 0) != ($1_1 | 0)) {
           continue
          }
          break;
         };
         $1_1 = $6_1;
        }
        HEAP32[$8_1 + 40 >> 2] = $1_1;
        $72($8_1 + 40 | 0);
        $1_1 = $8_1 + 8 | 0;
        $47($1_1, 93);
        $0_1 = HEAP32[$8_1 + 16 >> 2];
        if (($0_1 | 0) == HEAP32[$8_1 + 8 >> 2]) {
         $2($1_1, $0_1, 1, 1, 1)
        }
        HEAP8[$0_1 + HEAP32[$8_1 + 12 >> 2] | 0] = 44;
        HEAP32[$8_1 + 16 >> 2] = $0_1 + 1;
        $1_1 = $8_1 + 8 | 0;
        $1($1_1, 1054496, 2);
        $0_1 = HEAP32[$8_1 + 16 >> 2];
        if (($0_1 | 0) == HEAP32[$8_1 + 8 >> 2]) {
         $2($1_1, $0_1, 1, 1, 1)
        }
        HEAP8[$0_1 + HEAP32[$8_1 + 12 >> 2] | 0] = 91;
        $6_1 = HEAP32[$4_1 + 356 >> 2];
        HEAP32[$4_1 + 356 >> 2] = 0;
        HEAP32[$8_1 + 16 >> 2] = $0_1 + 1;
        $1_1 = HEAP32[$4_1 + 352 >> 2];
        HEAP32[$8_1 + 56 >> 2] = 0;
        HEAP32[$8_1 + 52 >> 2] = $6_1;
        HEAP32[$8_1 + 48 >> 2] = $4_1 + 348;
        $9_1 = $6_1 << 2;
        $0_1 = $9_1 + $1_1 | 0;
        HEAP32[$8_1 + 44 >> 2] = $0_1;
        if ($6_1) {
         while (1) {
          $4_1 = $11_1 + 8 | 0;
          $41($4_1, HEAP32[$1_1 >> 2], 0);
          $6_1 = HEAP32[$11_1 + 16 >> 2];
          if (($6_1 | 0) == HEAP32[$11_1 + 8 >> 2]) {
           $2($4_1, $6_1, 1, 1, 1)
          }
          $1_1 = $1_1 + 4 | 0;
          HEAP8[$6_1 + HEAP32[$11_1 + 12 >> 2] | 0] = 44;
          HEAP32[$11_1 + 16 >> 2] = $6_1 + 1;
          $9_1 = $9_1 - 4 | 0;
          if ($9_1) {
           continue
          }
          break;
         };
         $1_1 = $0_1;
        }
        HEAP32[$11_1 + 40 >> 2] = $1_1;
        $71($11_1 + 40 | 0);
        $1_1 = $11_1 + 8 | 0;
        $47($1_1, 93);
        $0_1 = HEAP32[$11_1 + 16 >> 2];
        if (($0_1 | 0) == HEAP32[$11_1 + 8 >> 2]) {
         $2($1_1, $0_1, 1, 1, 1)
        }
        HEAP8[$0_1 + HEAP32[$11_1 + 12 >> 2] | 0] = 44;
        HEAP32[$11_1 + 16 >> 2] = $0_1 + 1;
        $1_1 = $11_1 + 8 | 0;
        $1($1_1, 1054498, 6);
        $0_1 = HEAP32[$11_1 + 16 >> 2];
        if (($0_1 | 0) == HEAP32[$11_1 + 8 >> 2]) {
         $2($1_1, $0_1, 1, 1, 1)
        }
        HEAP8[$0_1 + HEAP32[$11_1 + 12 >> 2] | 0] = 91;
        $1_1 = $0_1 + 1 | 0;
        HEAP32[$11_1 + 16 >> 2] = $1_1;
        if ($21_1) {
         $8_1 = Math_imul($21_1, 40);
         $9_1 = 0;
         while (1) {
          block288 : {
           block286 : {
            block285 : {
             block287 : {
              $4_1 = $9_1 + $23_1 | 0;
              switch (HEAP32[$4_1 >> 2] - 1 | 0) {
              case 0:
               break block285;
              case 1:
               break block286;
              default:
               break block287;
              };
             }
             if (HEAP32[$11_1 + 8 >> 2] - $1_1 >>> 0 <= 18) {
              $2($11_1 + 8 | 0, $1_1, 19, 1, 1);
              $1_1 = HEAP32[$11_1 + 16 >> 2];
             }
             $6_1 = HEAPU8[1054508] | HEAPU8[1054509] << 8 | (HEAPU8[1054510] << 16 | HEAPU8[1054511] << 24);
             $0_1 = HEAP32[$11_1 + 12 >> 2] + $1_1 | 0;
             $5_1 = 0;
             $18_1 = $5_1 | (HEAPU8[1054504] | HEAPU8[1054505] << 8 | (HEAPU8[1054506] << 16 | HEAPU8[1054507] << 24));
             HEAP8[$0_1 | 0] = $18_1;
             HEAP8[$0_1 + 1 | 0] = $18_1 >>> 8;
             HEAP8[$0_1 + 2 | 0] = $18_1 >>> 16;
             HEAP8[$0_1 + 3 | 0] = $18_1 >>> 24;
             HEAP8[$0_1 + 4 | 0] = $6_1;
             HEAP8[$0_1 + 5 | 0] = $6_1 >>> 8;
             HEAP8[$0_1 + 6 | 0] = $6_1 >>> 16;
             HEAP8[$0_1 + 7 | 0] = $6_1 >>> 24;
             $6_1 = HEAPU8[1054516] | HEAPU8[1054517] << 8 | (HEAPU8[1054518] << 16 | HEAPU8[1054519] << 24);
             $18_1 = HEAPU8[1054512] | HEAPU8[1054513] << 8 | (HEAPU8[1054514] << 16 | HEAPU8[1054515] << 24);
             HEAP8[$0_1 + 8 | 0] = $18_1;
             HEAP8[$0_1 + 9 | 0] = $18_1 >>> 8;
             HEAP8[$0_1 + 10 | 0] = $18_1 >>> 16;
             HEAP8[$0_1 + 11 | 0] = $18_1 >>> 24;
             HEAP8[$0_1 + 12 | 0] = $6_1;
             HEAP8[$0_1 + 13 | 0] = $6_1 >>> 8;
             HEAP8[$0_1 + 14 | 0] = $6_1 >>> 16;
             HEAP8[$0_1 + 15 | 0] = $6_1 >>> 24;
             $6_1 = HEAPU8[1054519] | HEAPU8[1054520] << 8 | (HEAPU8[1054521] << 16 | HEAPU8[1054522] << 24);
             HEAP8[$0_1 + 15 | 0] = $6_1;
             HEAP8[$0_1 + 16 | 0] = $6_1 >>> 8;
             HEAP8[$0_1 + 17 | 0] = $6_1 >>> 16;
             HEAP8[$0_1 + 18 | 0] = $6_1 >>> 24;
             HEAP32[$11_1 + 16 >> 2] = $1_1 + 19;
             $0_1 = $11_1 + 8 | 0;
             $45($0_1, HEAP32[$4_1 + 4 >> 2], HEAP32[$4_1 + 8 >> 2]);
             $1_1 = HEAP32[$11_1 + 16 >> 2];
             if (HEAP32[$11_1 + 8 >> 2] - $1_1 >>> 0 <= 1) {
              $2($0_1, $1_1, 2, 1, 1);
              $1_1 = HEAP32[$11_1 + 16 >> 2];
             }
             $0_1 = HEAP32[$11_1 + 12 >> 2] + $1_1 | 0;
             HEAP8[$0_1 | 0] = 125;
             HEAP8[$0_1 + 1 | 0] = 44;
             $1_1 = $1_1 + 2 | 0;
             break block288;
            }
            if (HEAP32[$11_1 + 8 >> 2] - $1_1 >>> 0 <= 23) {
             $2($11_1 + 8 | 0, $1_1, 24, 1, 1);
             $1_1 = HEAP32[$11_1 + 16 >> 2];
            }
            $6_1 = HEAPU8[1054527] | HEAPU8[1054528] << 8 | (HEAPU8[1054529] << 16 | HEAPU8[1054530] << 24);
            $0_1 = HEAP32[$11_1 + 12 >> 2] + $1_1 | 0;
            $5_1 = 0;
            $18_1 = $5_1 | (HEAPU8[1054523] | HEAPU8[1054524] << 8 | (HEAPU8[1054525] << 16 | HEAPU8[1054526] << 24));
            HEAP8[$0_1 | 0] = $18_1;
            HEAP8[$0_1 + 1 | 0] = $18_1 >>> 8;
            HEAP8[$0_1 + 2 | 0] = $18_1 >>> 16;
            HEAP8[$0_1 + 3 | 0] = $18_1 >>> 24;
            HEAP8[$0_1 + 4 | 0] = $6_1;
            HEAP8[$0_1 + 5 | 0] = $6_1 >>> 8;
            HEAP8[$0_1 + 6 | 0] = $6_1 >>> 16;
            HEAP8[$0_1 + 7 | 0] = $6_1 >>> 24;
            $6_1 = HEAPU8[1054535] | HEAPU8[1054536] << 8 | (HEAPU8[1054537] << 16 | HEAPU8[1054538] << 24);
            $18_1 = HEAPU8[1054531] | HEAPU8[1054532] << 8 | (HEAPU8[1054533] << 16 | HEAPU8[1054534] << 24);
            HEAP8[$0_1 + 8 | 0] = $18_1;
            HEAP8[$0_1 + 9 | 0] = $18_1 >>> 8;
            HEAP8[$0_1 + 10 | 0] = $18_1 >>> 16;
            HEAP8[$0_1 + 11 | 0] = $18_1 >>> 24;
            HEAP8[$0_1 + 12 | 0] = $6_1;
            HEAP8[$0_1 + 13 | 0] = $6_1 >>> 8;
            HEAP8[$0_1 + 14 | 0] = $6_1 >>> 16;
            HEAP8[$0_1 + 15 | 0] = $6_1 >>> 24;
            $6_1 = HEAPU8[1054543] | HEAPU8[1054544] << 8 | (HEAPU8[1054545] << 16 | HEAPU8[1054546] << 24);
            $18_1 = HEAPU8[1054539] | HEAPU8[1054540] << 8 | (HEAPU8[1054541] << 16 | HEAPU8[1054542] << 24);
            HEAP8[$0_1 + 16 | 0] = $18_1;
            HEAP8[$0_1 + 17 | 0] = $18_1 >>> 8;
            HEAP8[$0_1 + 18 | 0] = $18_1 >>> 16;
            HEAP8[$0_1 + 19 | 0] = $18_1 >>> 24;
            HEAP8[$0_1 + 20 | 0] = $6_1;
            HEAP8[$0_1 + 21 | 0] = $6_1 >>> 8;
            HEAP8[$0_1 + 22 | 0] = $6_1 >>> 16;
            HEAP8[$0_1 + 23 | 0] = $6_1 >>> 24;
            HEAP32[$11_1 + 16 >> 2] = $1_1 + 24;
            $0_1 = $11_1 + 8 | 0;
            $45($0_1, HEAP32[$4_1 + 4 >> 2], HEAP32[$4_1 + 8 >> 2]);
            $1_1 = HEAP32[$11_1 + 16 >> 2];
            if (HEAP32[$11_1 + 8 >> 2] - $1_1 >>> 0 <= 1) {
             $2($0_1, $1_1, 2, 1, 1);
             $1_1 = HEAP32[$11_1 + 16 >> 2];
            }
            $0_1 = HEAP32[$11_1 + 12 >> 2] + $1_1 | 0;
            HEAP8[$0_1 | 0] = 125;
            HEAP8[$0_1 + 1 | 0] = 44;
            $1_1 = $1_1 + 2 | 0;
            break block288;
           }
           if (HEAP32[$11_1 + 8 >> 2] - $1_1 >>> 0 <= 23) {
            $2($11_1 + 8 | 0, $1_1, 24, 1, 1);
            $1_1 = HEAP32[$11_1 + 16 >> 2];
           }
           $6_1 = HEAPU8[1054551] | HEAPU8[1054552] << 8 | (HEAPU8[1054553] << 16 | HEAPU8[1054554] << 24);
           $0_1 = HEAP32[$11_1 + 12 >> 2] + $1_1 | 0;
           $5_1 = 0;
           $18_1 = $5_1 | (HEAPU8[1054547] | HEAPU8[1054548] << 8 | (HEAPU8[1054549] << 16 | HEAPU8[1054550] << 24));
           HEAP8[$0_1 | 0] = $18_1;
           HEAP8[$0_1 + 1 | 0] = $18_1 >>> 8;
           HEAP8[$0_1 + 2 | 0] = $18_1 >>> 16;
           HEAP8[$0_1 + 3 | 0] = $18_1 >>> 24;
           HEAP8[$0_1 + 4 | 0] = $6_1;
           HEAP8[$0_1 + 5 | 0] = $6_1 >>> 8;
           HEAP8[$0_1 + 6 | 0] = $6_1 >>> 16;
           HEAP8[$0_1 + 7 | 0] = $6_1 >>> 24;
           $6_1 = HEAPU8[1054559] | HEAPU8[1054560] << 8 | (HEAPU8[1054561] << 16 | HEAPU8[1054562] << 24);
           $18_1 = HEAPU8[1054555] | HEAPU8[1054556] << 8 | (HEAPU8[1054557] << 16 | HEAPU8[1054558] << 24);
           HEAP8[$0_1 + 8 | 0] = $18_1;
           HEAP8[$0_1 + 9 | 0] = $18_1 >>> 8;
           HEAP8[$0_1 + 10 | 0] = $18_1 >>> 16;
           HEAP8[$0_1 + 11 | 0] = $18_1 >>> 24;
           HEAP8[$0_1 + 12 | 0] = $6_1;
           HEAP8[$0_1 + 13 | 0] = $6_1 >>> 8;
           HEAP8[$0_1 + 14 | 0] = $6_1 >>> 16;
           HEAP8[$0_1 + 15 | 0] = $6_1 >>> 24;
           $6_1 = HEAPU8[1054567] | HEAPU8[1054568] << 8 | (HEAPU8[1054569] << 16 | HEAPU8[1054570] << 24);
           $18_1 = HEAPU8[1054563] | HEAPU8[1054564] << 8 | (HEAPU8[1054565] << 16 | HEAPU8[1054566] << 24);
           HEAP8[$0_1 + 16 | 0] = $18_1;
           HEAP8[$0_1 + 17 | 0] = $18_1 >>> 8;
           HEAP8[$0_1 + 18 | 0] = $18_1 >>> 16;
           HEAP8[$0_1 + 19 | 0] = $18_1 >>> 24;
           HEAP8[$0_1 + 20 | 0] = $6_1;
           HEAP8[$0_1 + 21 | 0] = $6_1 >>> 8;
           HEAP8[$0_1 + 22 | 0] = $6_1 >>> 16;
           HEAP8[$0_1 + 23 | 0] = $6_1 >>> 24;
           HEAP32[$11_1 + 16 >> 2] = $1_1 + 24;
           $0_1 = $11_1 + 8 | 0;
           $46($0_1, 1054571, 10, HEAP32[$4_1 + 4 >> 2], 0);
           $1_1 = HEAP32[$4_1 + 8 >> 2];
           $46($0_1, 1053943, 5, $1_1, $1_1 >> 31);
           $1_1 = HEAP32[$4_1 + 12 >> 2];
           $46($0_1, 1053939, 4, $1_1, $1_1 >> 31);
           $1_1 = HEAP32[$4_1 + 16 >> 2];
           $46($0_1, 1053948, 6, $1_1, $1_1 >> 31);
           $46($0_1, 1054581, 11, HEAP32[$4_1 + 20 >> 2], 0);
           $1_1 = $4_1 + 32 | 0;
           $46($0_1, 1054592, 10, HEAP32[$1_1 >> 2], HEAP32[$1_1 + 4 >> 2]);
           $1_1 = HEAP32[$4_1 + 24 >> 2];
           $46($0_1, 1054602, 7, $1_1, $1_1 >> 31);
           $1_1 = HEAP32[$4_1 + 28 >> 2];
           $46($0_1, 1054609, 6, $1_1, $1_1 >> 31);
           $47($0_1, 125);
           $1_1 = HEAP32[$11_1 + 16 >> 2];
           if (($1_1 | 0) == HEAP32[$11_1 + 8 >> 2]) {
            $2($0_1, $1_1, 1, 1, 1)
           }
           HEAP8[$1_1 + HEAP32[$11_1 + 12 >> 2] | 0] = 44;
           $1_1 = $1_1 + 1 | 0;
          }
          HEAP32[$11_1 + 16 >> 2] = $1_1;
          $9_1 = $9_1 + 40 | 0;
          if (($8_1 | 0) != ($9_1 | 0)) {
           continue
          }
          break;
         };
        }
        $0_1 = $11_1 + 8 | 0;
        $47($0_1, 93);
        $47($0_1, 125);
        HEAP32[$15_1 + 8 >> 2] = HEAP32[$11_1 + 16 >> 2];
        $6_1 = HEAP32[$11_1 + 12 >> 2];
        HEAP32[$15_1 >> 2] = HEAP32[$11_1 + 8 >> 2];
        HEAP32[$15_1 + 4 >> 2] = $6_1;
        global$0 = $11_1 - -64 | 0;
        break block289;
       }
       $135($6_1, $1_1, 1054616);
       wasm2js_trap();
      }
      $135($0_1, $1_1, 1054468);
      wasm2js_trap();
     }
     $10($37_1, 8, 40);
     $0_1 = HEAP32[$25_1 + 36 >> 2];
     break block290;
    }
    $0_1 = 26;
    $1_1 = $92(26, 1);
    if (!$1_1) {
     break block291
    }
    $6_1 = HEAPU8[1050912] | HEAPU8[1050913] << 8;
    HEAP8[$1_1 + 24 | 0] = $6_1;
    HEAP8[$1_1 + 25 | 0] = $6_1 >>> 8;
    $6_1 = HEAPU8[1050908] | HEAPU8[1050909] << 8 | (HEAPU8[1050910] << 16 | HEAPU8[1050911] << 24);
    $4_1 = 0 | (HEAPU8[1050904] | HEAPU8[1050905] << 8 | (HEAPU8[1050906] << 16 | HEAPU8[1050907] << 24));
    HEAP8[$1_1 + 16 | 0] = $4_1;
    HEAP8[$1_1 + 17 | 0] = $4_1 >>> 8;
    HEAP8[$1_1 + 18 | 0] = $4_1 >>> 16;
    HEAP8[$1_1 + 19 | 0] = $4_1 >>> 24;
    HEAP8[$1_1 + 20 | 0] = $6_1;
    HEAP8[$1_1 + 21 | 0] = $6_1 >>> 8;
    HEAP8[$1_1 + 22 | 0] = $6_1 >>> 16;
    HEAP8[$1_1 + 23 | 0] = $6_1 >>> 24;
    $6_1 = HEAPU8[1050900] | HEAPU8[1050901] << 8 | (HEAPU8[1050902] << 16 | HEAPU8[1050903] << 24);
    $4_1 = HEAPU8[1050896] | HEAPU8[1050897] << 8 | (HEAPU8[1050898] << 16 | HEAPU8[1050899] << 24);
    HEAP8[$1_1 + 8 | 0] = $4_1;
    HEAP8[$1_1 + 9 | 0] = $4_1 >>> 8;
    HEAP8[$1_1 + 10 | 0] = $4_1 >>> 16;
    HEAP8[$1_1 + 11 | 0] = $4_1 >>> 24;
    HEAP8[$1_1 + 12 | 0] = $6_1;
    HEAP8[$1_1 + 13 | 0] = $6_1 >>> 8;
    HEAP8[$1_1 + 14 | 0] = $6_1 >>> 16;
    HEAP8[$1_1 + 15 | 0] = $6_1 >>> 24;
    $6_1 = HEAPU8[1050892] | HEAPU8[1050893] << 8 | (HEAPU8[1050894] << 16 | HEAPU8[1050895] << 24);
    $4_1 = HEAPU8[1050888] | HEAPU8[1050889] << 8 | (HEAPU8[1050890] << 16 | HEAPU8[1050891] << 24);
    HEAP8[$1_1 | 0] = $4_1;
    HEAP8[$1_1 + 1 | 0] = $4_1 >>> 8;
    HEAP8[$1_1 + 2 | 0] = $4_1 >>> 16;
    HEAP8[$1_1 + 3 | 0] = $4_1 >>> 24;
    HEAP8[$1_1 + 4 | 0] = $6_1;
    HEAP8[$1_1 + 5 | 0] = $6_1 >>> 8;
    HEAP8[$1_1 + 6 | 0] = $6_1 >>> 16;
    HEAP8[$1_1 + 7 | 0] = $6_1 >>> 24;
    HEAP32[$25_1 + 36 >> 2] = 26;
    HEAP32[$25_1 + 32 >> 2] = $1_1;
    HEAP32[$25_1 + 28 >> 2] = 26;
   }
   HEAP8[$39_1 | 0] = 0;
   $50($25_1 + 8 | 0, 1064036);
   $1_1 = HEAP32[$25_1 + 12 >> 2];
   $10($1_1 + 4 | 0, 1, 1);
   HEAP8[$1_1 | 0] = 0;
   HEAP32[$1_1 + 12 >> 2] = HEAP32[$25_1 + 36 >> 2];
   $6_1 = HEAP32[$25_1 + 32 >> 2];
   HEAP32[$1_1 + 4 >> 2] = HEAP32[$25_1 + 28 >> 2];
   HEAP32[$1_1 + 8 >> 2] = $6_1;
   global$0 = $25_1 - -64 | 0;
   return $0_1 | 0;
  }
  $117(1, 26);
  wasm2js_trap();
 }
 
 function $85($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0, $3_1 = 0, $4_1 = 0;
  $2_1 = global$0 - 16 | 0;
  global$0 = $2_1;
  HEAP32[$2_1 + 12 >> 2] = $0_1;
  $0_1 = 0;
  if (HEAPU8[1064096] != 3) {
   $3()
  }
  $50($2_1, 1064056);
  $3_1 = HEAP32[$2_1 + 4 >> 2];
  $4_1 = $5($3_1 + 8 | 0, $2_1 + 12 | 0);
  if ($4_1) {
   $0_1 = $15($4_1, $1_1)
  }
  HEAP8[$3_1 | 0] = 0;
  global$0 = $2_1 + 16 | 0;
  return $0_1 | 0;
 }
 
 function $86() {
  var $0_1 = 0, $1_1 = 0, $2_1 = 0, $3_1 = 0;
  $3_1 = global$0 - 16 | 0;
  global$0 = $3_1;
  $0_1 = $92(25, 1);
  if (!$0_1) {
   $117(1, 25);
   wasm2js_trap();
  }
  HEAP8[$0_1 + 24 | 0] = HEAPU8[1058972];
  $1_1 = HEAPU8[1058968] | HEAPU8[1058969] << 8 | (HEAPU8[1058970] << 16 | HEAPU8[1058971] << 24);
  $2_1 = 0 | (HEAPU8[1058964] | HEAPU8[1058965] << 8 | (HEAPU8[1058966] << 16 | HEAPU8[1058967] << 24));
  HEAP8[$0_1 + 16 | 0] = $2_1;
  HEAP8[$0_1 + 17 | 0] = $2_1 >>> 8;
  HEAP8[$0_1 + 18 | 0] = $2_1 >>> 16;
  HEAP8[$0_1 + 19 | 0] = $2_1 >>> 24;
  HEAP8[$0_1 + 20 | 0] = $1_1;
  HEAP8[$0_1 + 21 | 0] = $1_1 >>> 8;
  HEAP8[$0_1 + 22 | 0] = $1_1 >>> 16;
  HEAP8[$0_1 + 23 | 0] = $1_1 >>> 24;
  $1_1 = HEAPU8[1058960] | HEAPU8[1058961] << 8 | (HEAPU8[1058962] << 16 | HEAPU8[1058963] << 24);
  $2_1 = HEAPU8[1058956] | HEAPU8[1058957] << 8 | (HEAPU8[1058958] << 16 | HEAPU8[1058959] << 24);
  HEAP8[$0_1 + 8 | 0] = $2_1;
  HEAP8[$0_1 + 9 | 0] = $2_1 >>> 8;
  HEAP8[$0_1 + 10 | 0] = $2_1 >>> 16;
  HEAP8[$0_1 + 11 | 0] = $2_1 >>> 24;
  HEAP8[$0_1 + 12 | 0] = $1_1;
  HEAP8[$0_1 + 13 | 0] = $1_1 >>> 8;
  HEAP8[$0_1 + 14 | 0] = $1_1 >>> 16;
  HEAP8[$0_1 + 15 | 0] = $1_1 >>> 24;
  $1_1 = HEAPU8[1058952] | HEAPU8[1058953] << 8 | (HEAPU8[1058954] << 16 | HEAPU8[1058955] << 24);
  $2_1 = HEAPU8[1058948] | HEAPU8[1058949] << 8 | (HEAPU8[1058950] << 16 | HEAPU8[1058951] << 24);
  HEAP8[$0_1 | 0] = $2_1;
  HEAP8[$0_1 + 1 | 0] = $2_1 >>> 8;
  HEAP8[$0_1 + 2 | 0] = $2_1 >>> 16;
  HEAP8[$0_1 + 3 | 0] = $2_1 >>> 24;
  HEAP8[$0_1 + 4 | 0] = $1_1;
  HEAP8[$0_1 + 5 | 0] = $1_1 >>> 8;
  HEAP8[$0_1 + 6 | 0] = $1_1 >>> 16;
  HEAP8[$0_1 + 7 | 0] = $1_1 >>> 24;
  $50($3_1 + 8 | 0, 1064036);
  $1_1 = HEAP32[$3_1 + 12 >> 2];
  $10($1_1 + 4 | 0, 1, 1);
  HEAP32[$1_1 + 12 >> 2] = 25;
  HEAP32[$1_1 + 8 >> 2] = $0_1;
  HEAP32[$1_1 + 4 >> 2] = 25;
  HEAP8[$1_1 | 0] = 0;
  global$0 = $3_1 + 16 | 0;
  return 25;
 }
 
 function $87($0_1, $1_1, $2_1, $3_1) {
  var $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0;
  $6_1 = $0_1 - 4 | 0;
  $8_1 = HEAP32[$6_1 >> 2];
  $4_1 = $8_1 & -8;
  block2 : {
   block3 : {
    block10 : {
     block4 : {
      block6 : {
       block8 : {
        block9 : {
         block : {
          $5_1 = $8_1 & 3;
          if ($4_1 >>> 0 >= ($5_1 ? 4 : 8) + $1_1 >>> 0) {
           $7_1 = $1_1 + 39 | 0;
           if ($7_1 >>> 0 < $4_1 >>> 0 ? $5_1 : 0) {
            break block
           }
           block1 : {
            if ($2_1 >>> 0 >= 9) {
             $2_1 = $93($2_1, $3_1);
             if ($2_1) {
              break block1
             }
             $0_1 = 0;
             break block2;
            }
            $2_1 = 0;
            if ($3_1 >>> 0 > 4294901708) {
             break block3
            }
            $1_1 = $3_1 >>> 0 < 11 ? 16 : $3_1 + 11 & -8;
            $7_1 = $0_1 - 8 | 0;
            if (!$5_1) {
             if ($1_1 >>> 0 < 256) {
              break block4
             }
             if (!$7_1) {
              break block4
             }
             if ($1_1 >>> 0 >= $4_1 >>> 0) {
              break block4
             }
             if ($4_1 - $1_1 >>> 0 > 131072) {
              break block4
             }
             break block2;
            }
            $5_1 = $4_1 + $7_1 | 0;
            block5 : {
             if ($1_1 >>> 0 > $4_1 >>> 0) {
              if (($5_1 | 0) == HEAP32[266146]) {
               break block5
              }
              if (($5_1 | 0) != HEAP32[266145]) {
               $8_1 = HEAP32[$5_1 + 4 >> 2];
               if ($8_1 & 2) {
                break block4
               }
               $8_1 = $8_1 & -8;
               $4_1 = $8_1 + $4_1 | 0;
               if ($4_1 >>> 0 < $1_1 >>> 0) {
                break block4
               }
               $97($5_1, $8_1);
               $5_1 = $4_1 - $1_1 | 0;
               if ($5_1 >>> 0 >= 16) {
                HEAP32[$6_1 >> 2] = $1_1 | HEAP32[$6_1 >> 2] & 1 | 2;
                $1_1 = $1_1 + $7_1 | 0;
                HEAP32[$1_1 + 4 >> 2] = $5_1 | 3;
                $4_1 = $4_1 + $7_1 | 0;
                HEAP32[$4_1 + 4 >> 2] = HEAP32[$4_1 + 4 >> 2] | 1;
                $98($1_1, $5_1);
                break block6;
               }
               HEAP32[$6_1 >> 2] = $4_1 | HEAP32[$6_1 >> 2] & 1 | 2;
               $1_1 = $4_1 + $7_1 | 0;
               HEAP32[$1_1 + 4 >> 2] = HEAP32[$1_1 + 4 >> 2] | 1;
               break block6;
              }
              $4_1 = $4_1 + HEAP32[266143] | 0;
              if ($4_1 >>> 0 < $1_1 >>> 0) {
               break block4
              }
              $5_1 = $4_1 - $1_1 | 0;
              block7 : {
               if ($5_1 >>> 0 <= 15) {
                HEAP32[$6_1 >> 2] = $4_1 | $8_1 & 1 | 2;
                $1_1 = $4_1 + $7_1 | 0;
                HEAP32[$1_1 + 4 >> 2] = HEAP32[$1_1 + 4 >> 2] | 1;
                $5_1 = 0;
                $1_1 = 0;
                break block7;
               }
               HEAP32[$6_1 >> 2] = $1_1 | $8_1 & 1 | 2;
               $1_1 = $1_1 + $7_1 | 0;
               HEAP32[$1_1 + 4 >> 2] = $5_1 | 1;
               $4_1 = $4_1 + $7_1 | 0;
               HEAP32[$4_1 >> 2] = $5_1;
               HEAP32[$4_1 + 4 >> 2] = HEAP32[$4_1 + 4 >> 2] & -2;
              }
              HEAP32[266145] = $1_1;
              HEAP32[266143] = $5_1;
              break block6;
             }
             $4_1 = $4_1 - $1_1 | 0;
             if ($4_1 >>> 0 <= 15) {
              break block6
             }
             HEAP32[$6_1 >> 2] = $1_1 | $8_1 & 1 | 2;
             $1_1 = $1_1 + $7_1 | 0;
             HEAP32[$1_1 + 4 >> 2] = $4_1 | 3;
             HEAP32[$5_1 + 4 >> 2] = HEAP32[$5_1 + 4 >> 2] | 1;
             $98($1_1, $4_1);
             break block6;
            }
            $4_1 = $4_1 + HEAP32[266144] | 0;
            if ($4_1 >>> 0 > $1_1 >>> 0) {
             break block8
            }
            break block4;
           }
           $3_1 = $1_1 >>> 0 > $3_1 >>> 0 ? $3_1 : $1_1;
           if ($3_1) {
            $159($2_1, $0_1, $3_1)
           }
           $6_1 = HEAP32[$6_1 >> 2];
           $3_1 = $6_1 & -8;
           $4_1 = $1_1;
           $1_1 = $6_1 & 3;
           if ($3_1 >>> 0 < $4_1 + ($1_1 ? 4 : 8) >>> 0) {
            break block9
           }
           if (!$1_1) {
            break block10
           }
           if ($3_1 >>> 0 <= $7_1 >>> 0) {
            break block10
           }
           $127(1059924, 46, 1059972);
           wasm2js_trap();
          }
          $127(1059860, 46, 1059908);
          wasm2js_trap();
         }
         $127(1059924, 46, 1059972);
         wasm2js_trap();
        }
        $127(1059860, 46, 1059908);
        wasm2js_trap();
       }
       HEAP32[$6_1 >> 2] = $1_1 | $8_1 & 1 | 2;
       $5_1 = $1_1 + $7_1 | 0;
       $1_1 = $4_1 - $1_1 | 0;
       HEAP32[$5_1 + 4 >> 2] = $1_1 | 1;
       HEAP32[266144] = $1_1;
       HEAP32[266146] = $5_1;
      }
      if (!$7_1) {
       break block4
      }
      break block2;
     }
     $1_1 = $94($3_1);
     if (!$1_1) {
      break block3
     }
     $2_1 = HEAP32[$6_1 >> 2];
     $2_1 = ($2_1 & 3 ? -4 : -8) + ($2_1 & -8) | 0;
     $2_1 = $2_1 >>> 0 > $3_1 >>> 0 ? $3_1 : $2_1;
     if ($2_1) {
      $159($1_1, $0_1, $2_1)
     }
     $2_1 = $1_1;
    }
    $96($0_1);
   }
   $0_1 = $2_1;
  }
  return $0_1;
 }
 
 function $88($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0;
  $3_1 = global$0 - 16 | 0;
  global$0 = $3_1;
  $4_1 = $2_1;
  $2_1 = $1_1 + $2_1 | 0;
  if ($4_1 >>> 0 > $2_1 >>> 0) {
   $117(0, 0);
   wasm2js_trap();
  }
  $5_1 = $3_1 + 4 | 0;
  $8_1 = HEAP32[$0_1 + 4 >> 2];
  $7_1 = 1;
  $1_1 = 4;
  $6_1 = HEAP32[$0_1 >> 2];
  $4_1 = $6_1 << 1;
  $2_1 = $2_1 >>> 0 > $4_1 >>> 0 ? $2_1 : $4_1;
  $4_1 = $2_1 >>> 0 <= 8 ? 8 : $2_1;
  $2_1 = $4_1;
  block : {
   if ($2_1 >>> 0 > 2147483647) {
    $2_1 = 0;
    break block;
   }
   block3 : {
    block2 : {
     block1 : {
      if ($6_1) {
       $1_1 = $87($8_1, $6_1, 1, $2_1);
       break block1;
      }
      if (!$2_1) {
       $1_1 = 1;
       break block2;
      }
      $1_1 = $92($2_1, 1);
     }
     if ($1_1) {
      break block2
     }
     HEAP32[$5_1 + 4 >> 2] = 1;
     break block3;
    }
    HEAP32[$5_1 + 4 >> 2] = $1_1;
    $7_1 = 0;
   }
   $1_1 = 8;
  }
  HEAP32[$1_1 + $5_1 >> 2] = $2_1;
  HEAP32[$5_1 >> 2] = $7_1;
  if (HEAP32[$3_1 + 4 >> 2] == 1) {
   $117(HEAP32[$3_1 + 8 >> 2], HEAP32[$3_1 + 12 >> 2]);
   wasm2js_trap();
  }
  $1_1 = HEAP32[$3_1 + 8 >> 2];
  HEAP32[$0_1 >> 2] = $4_1;
  HEAP32[$0_1 + 4 >> 2] = $1_1;
  global$0 = $3_1 + 16 | 0;
 }
 
 function $89($0_1) {
  $0_1 = $0_1 | 0;
  wasm2js_trap();
 }
 
 function $90($0_1, $1_1, $2_1, $3_1, $4_1) {
  var $5_1 = 0, $6_1 = 0, $7_1 = 0;
  $5_1 = global$0 - 32 | 0;
  global$0 = $5_1;
  $7_1 = HEAP32[266038];
  HEAP32[266038] = $7_1 + 1;
  block7 : {
   block6 : {
    block4 : {
     block1 : {
      block5 : {
       block2 : {
        block3 : {
         $6_1 = 0;
         block : {
          if (($7_1 | 0) < 0) {
           break block
          }
          $6_1 = 1;
          if (HEAPU8[1064108]) {
           break block
          }
          HEAP8[1064108] = 1;
          HEAP32[266026] = HEAP32[266026] + 1;
          $6_1 = 2;
         }
         switch ($6_1 | 0) {
         case 0:
          break block1;
         case 2:
          break block3;
         default:
          break block2;
         };
        }
        $6_1 = HEAP32[266035];
        if (($6_1 | 0) < 0) {
         break block1
        }
        $7_1 = $6_1 + 1 | 0;
        if (($6_1 | 0) > ($7_1 | 0)) {
         break block4
        }
        HEAP32[266035] = $7_1;
        if (!HEAP32[266036]) {
         break block5
        }
        FUNCTION_TABLE[HEAP32[$1_1 + 20 >> 2]]($5_1 + 8 | 0, $0_1);
        HEAP8[$5_1 + 29 | 0] = $4_1;
        HEAP8[$5_1 + 28 | 0] = $3_1;
        HEAP32[$5_1 + 24 >> 2] = $2_1;
        $0_1 = HEAP32[$5_1 + 12 >> 2];
        $1_1 = HEAP32[$5_1 + 8 >> 2];
        HEAP32[$5_1 + 16 >> 2] = $1_1;
        HEAP32[$5_1 + 20 >> 2] = $0_1;
        FUNCTION_TABLE[HEAP32[HEAP32[266037] + 20 >> 2]](HEAP32[266036], $5_1 + 16 | 0);
        break block5;
       }
       FUNCTION_TABLE[HEAP32[$1_1 + 24 >> 2]]($5_1, $0_1);
       wasm2js_trap();
      }
      $0_1 = HEAP32[266035];
      HEAP32[266035] = $0_1 - 1;
      if (($0_1 | 0) <= 0) {
       break block6
      }
      HEAP8[1064108] = 0;
      if ($3_1) {
       break block7
      }
     }
     wasm2js_trap();
    }
    $0_1 = global$0 - 16 | 0;
    global$0 = $0_1;
    HEAP32[$0_1 + 4 >> 2] = 28;
    HEAP32[$0_1 >> 2] = 1059988;
    HEAP32[$0_1 + 8 >> 2] = $0_1;
    HEAP32[$0_1 + 12 >> 2] = 30;
    $132(1049096, $0_1 + 8 | 0, 1060016);
    wasm2js_trap();
   }
   $132(1060064, 77, 1060104);
   wasm2js_trap();
  }
  wasm2js_trap();
 }
 
 function $91($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  HEAP8[1064608] = 1;
 }
 
 function $92($0_1, $1_1) {
  if ($1_1 >>> 0 >= 9) {
   return $93($1_1, $0_1)
  }
  return $94($0_1);
 }
 
 function $93($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0;
  $0_1 = $0_1 >>> 0 <= 16 ? 16 : $0_1;
  block : {
   if (-65587 - $0_1 >>> 0 <= $1_1 >>> 0) {
    break block
   }
   $4_1 = $1_1 >>> 0 < 11 ? 16 : $1_1 + 11 & -8;
   $2_1 = $94(($4_1 + $0_1 | 0) + 12 | 0);
   if (!$2_1) {
    break block
   }
   $1_1 = $2_1 - 8 | 0;
   $3_1 = $0_1 - 1 | 0;
   block1 : {
    if (!($3_1 & $2_1)) {
     $0_1 = $1_1;
     break block1;
    }
    $5_1 = $2_1 - 4 | 0;
    $6_1 = HEAP32[$5_1 >> 2];
    $7_1 = $0_1;
    $0_1 = ($2_1 + $3_1 & 0 - $0_1) - 8 | 0;
    $0_1 = ($0_1 - $1_1 >>> 0 <= 16 ? $7_1 : 0) + $0_1 | 0;
    $2_1 = $0_1 - $1_1 | 0;
    $3_1 = ($6_1 & -8) - $2_1 | 0;
    if ($6_1 & 3) {
     HEAP32[$0_1 + 4 >> 2] = $3_1 | HEAP32[$0_1 + 4 >> 2] & 1 | 2;
     $3_1 = $0_1 + $3_1 | 0;
     HEAP32[$3_1 + 4 >> 2] = HEAP32[$3_1 + 4 >> 2] | 1;
     HEAP32[$5_1 >> 2] = $2_1 | HEAP32[$5_1 >> 2] & 1 | 2;
     $3_1 = $1_1 + $2_1 | 0;
     HEAP32[$3_1 + 4 >> 2] = HEAP32[$3_1 + 4 >> 2] | 1;
     $98($1_1, $2_1);
     break block1;
    }
    $1_1 = HEAP32[$1_1 >> 2];
    HEAP32[$0_1 + 4 >> 2] = $3_1;
    HEAP32[$0_1 >> 2] = $1_1 + $2_1;
   }
   $1_1 = HEAP32[$0_1 + 4 >> 2];
   block2 : {
    if (!($1_1 & 3)) {
     break block2
    }
    $2_1 = $1_1 & -8;
    if ($2_1 >>> 0 <= $4_1 + 16 >>> 0) {
     break block2
    }
    HEAP32[$0_1 + 4 >> 2] = $4_1 | $1_1 & 1 | 2;
    $1_1 = $0_1 + $4_1 | 0;
    $4_1 = $2_1 - $4_1 | 0;
    HEAP32[$1_1 + 4 >> 2] = $4_1 | 3;
    $2_1 = $0_1 + $2_1 | 0;
    HEAP32[$2_1 + 4 >> 2] = HEAP32[$2_1 + 4 >> 2] | 1;
    $98($1_1, $4_1);
   }
   $3_1 = $0_1 + 8 | 0;
  }
  return $3_1;
 }
 
 function $94($0_1) {
  var $1_1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, wasm2js_i32$0 = 0, wasm2js_i32$1 = 0;
  $9_1 = global$0 - 16 | 0;
  global$0 = $9_1;
  block : {
   block1 : {
    block2 : {
     if ($0_1 >>> 0 >= 245) {
      if ($0_1 >>> 0 > 4294901708) {
       $0_1 = 0;
       break block;
      }
      $1_1 = $0_1 + 11 | 0;
      $5_1 = $1_1 & -8;
      $8_1 = HEAP32[266142];
      if (!$8_1) {
       break block1
      }
      $7_1 = 31;
      if ($0_1 >>> 0 >= 16777205) {
       break block2
      }
      $0_1 = Math_clz32($1_1 >>> 8 | 0);
      $7_1 = (($5_1 >>> 38 - $0_1 & 1) - ($0_1 << 1) | 0) + 62 | 0;
      break block2;
     }
     block9 : {
      block11 : {
       block5 : {
        block4 : {
         block3 : {
          $4_1 = HEAP32[266141];
          $5_1 = $0_1 >>> 0 < 11 ? 16 : $0_1 + 11 & 504;
          $0_1 = $5_1 >>> 3 | 0;
          $1_1 = $4_1 >>> $0_1 | 0;
          if ($1_1 & 3) {
           $6_1 = $0_1 + (($1_1 ^ -1) & 1) | 0;
           $1_1 = $6_1 << 3;
           $0_1 = $1_1 + 1064300 | 0;
           $2_1 = HEAP32[$1_1 + 1064308 >> 2];
           $3_1 = HEAP32[$2_1 + 8 >> 2];
           if (($0_1 | 0) == ($3_1 | 0)) {
            break block3
           }
           HEAP32[$3_1 + 12 >> 2] = $0_1;
           HEAP32[$0_1 + 8 >> 2] = $3_1;
           break block4;
          }
          if (HEAPU32[266143] >= $5_1 >>> 0) {
           break block1
          }
          if ($1_1) {
           break block5
          }
          $0_1 = HEAP32[266142];
          if (!$0_1) {
           break block1
          }
          if ($0_1) {
           $0_1 = 31 - Math_clz32($0_1 - 1 ^ $0_1) | 0
          } else {
           $0_1 = 32
          }
          $1_1 = HEAP32[($0_1 << 2) + 1064156 >> 2];
          $3_1 = (HEAP32[$1_1 + 4 >> 2] & -8) - $5_1 | 0;
          $2_1 = $1_1;
          while (1) {
           block6 : {
            $0_1 = HEAP32[$1_1 + 16 >> 2];
            if ($0_1) {
             break block6
            }
            $0_1 = HEAP32[$1_1 + 20 >> 2];
            if ($0_1) {
             break block6
            }
            $7_1 = HEAP32[$2_1 + 24 >> 2];
            block8 : {
             block7 : {
              $0_1 = HEAP32[$2_1 + 12 >> 2];
              if (($2_1 | 0) == ($0_1 | 0)) {
               $0_1 = HEAP32[$2_1 + 20 >> 2];
               $1_1 = HEAP32[($0_1 ? 20 : 16) + $2_1 >> 2];
               if ($1_1) {
                break block7
               }
               $0_1 = 0;
               break block8;
              }
              $1_1 = HEAP32[$2_1 + 8 >> 2];
              HEAP32[$1_1 + 12 >> 2] = $0_1;
              HEAP32[$0_1 + 8 >> 2] = $1_1;
              break block8;
             }
             $4_1 = $0_1 ? $2_1 + 20 | 0 : $2_1 + 16 | 0;
             while (1) {
              $6_1 = $4_1;
              $0_1 = $1_1;
              $1_1 = HEAP32[$0_1 + 20 >> 2];
              $4_1 = $1_1 ? $0_1 + 20 | 0 : $0_1 + 16 | 0;
              $1_1 = HEAP32[($1_1 ? 20 : 16) + $0_1 >> 2];
              if ($1_1) {
               continue
              }
              break;
             };
             HEAP32[$6_1 >> 2] = 0;
            }
            if (!$7_1) {
             break block9
            }
            $1_1 = (HEAP32[$2_1 + 28 >> 2] << 2) + 1064156 | 0;
            block10 : {
             if (HEAP32[$1_1 >> 2] != ($2_1 | 0)) {
              if (HEAP32[$7_1 + 16 >> 2] != ($2_1 | 0)) {
               HEAP32[$7_1 + 20 >> 2] = $0_1;
               if ($0_1) {
                break block10
               }
               break block9;
              }
              HEAP32[$7_1 + 16 >> 2] = $0_1;
              if ($0_1) {
               break block10
              }
              break block9;
             }
             HEAP32[$1_1 >> 2] = $0_1;
             if (!$0_1) {
              break block11
             }
            }
            HEAP32[$0_1 + 24 >> 2] = $7_1;
            $1_1 = HEAP32[$2_1 + 16 >> 2];
            if ($1_1) {
             HEAP32[$0_1 + 16 >> 2] = $1_1;
             HEAP32[$1_1 + 24 >> 2] = $0_1;
            }
            $1_1 = HEAP32[$2_1 + 20 >> 2];
            if (!$1_1) {
             break block9
            }
            HEAP32[$0_1 + 20 >> 2] = $1_1;
            HEAP32[$1_1 + 24 >> 2] = $0_1;
            break block9;
           }
           $4_1 = (HEAP32[$0_1 + 4 >> 2] & -8) - $5_1 | 0;
           $1_1 = $4_1 >>> 0 < $3_1 >>> 0;
           $3_1 = $1_1 ? $4_1 : $3_1;
           $2_1 = $1_1 ? $0_1 : $2_1;
           $1_1 = $0_1;
           continue;
          };
         }
         (wasm2js_i32$0 = 1064564, wasm2js_i32$1 = __wasm_rotl_i32($6_1) & $4_1), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
        }
        $0_1 = $2_1 + 8 | 0;
        HEAP32[$2_1 + 4 >> 2] = $1_1 | 3;
        $1_1 = $1_1 + $2_1 | 0;
        HEAP32[$1_1 + 4 >> 2] = HEAP32[$1_1 + 4 >> 2] | 1;
        break block;
       }
       $2_1 = 2 << $0_1;
       $0_1 = (0 - $2_1 | $2_1) & $1_1 << $0_1;
       $6_1 = $0_1 ? 31 - Math_clz32($0_1 ^ $0_1 - 1) | 0 : 32;
       $1_1 = $6_1 << 3;
       $2_1 = $1_1 + 1064300 | 0;
       $0_1 = HEAP32[$1_1 + 1064308 >> 2];
       $3_1 = HEAP32[$0_1 + 8 >> 2];
       block12 : {
        if (($2_1 | 0) != ($3_1 | 0)) {
         HEAP32[$3_1 + 12 >> 2] = $2_1;
         HEAP32[$2_1 + 8 >> 2] = $3_1;
         break block12;
        }
        (wasm2js_i32$0 = 1064564, wasm2js_i32$1 = __wasm_rotl_i32($6_1) & $4_1), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
       }
       HEAP32[$0_1 + 4 >> 2] = $5_1 | 3;
       $7_1 = $0_1 + $5_1 | 0;
       $6_1 = $1_1 - $5_1 | 0;
       HEAP32[$7_1 + 4 >> 2] = $6_1 | 1;
       HEAP32[$0_1 + $1_1 >> 2] = $6_1;
       $2_1 = HEAP32[266143];
       if ($2_1) {
        $1_1 = HEAP32[266145];
        $4_1 = HEAP32[266141];
        $3_1 = 1 << ($2_1 >>> 3);
        block13 : {
         if (!($4_1 & $3_1)) {
          HEAP32[266141] = $3_1 | $4_1;
          $3_1 = ($2_1 & -8) + 1064300 | 0;
          $4_1 = $3_1;
          break block13;
         }
         $2_1 = $2_1 & -8;
         $4_1 = $2_1 + 1064300 | 0;
         $3_1 = HEAP32[$2_1 + 1064308 >> 2];
        }
        HEAP32[$4_1 + 8 >> 2] = $1_1;
        HEAP32[$3_1 + 12 >> 2] = $1_1;
        HEAP32[$1_1 + 12 >> 2] = $4_1;
        HEAP32[$1_1 + 8 >> 2] = $3_1;
       }
       $0_1 = $0_1 + 8 | 0;
       HEAP32[266145] = $7_1;
       HEAP32[266143] = $6_1;
       break block;
      }
      (wasm2js_i32$0 = 1064568, wasm2js_i32$1 = HEAP32[266142] & __wasm_rotl_i32(HEAP32[$2_1 + 28 >> 2])), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
     }
     block16 : {
      block14 : {
       if ($3_1 >>> 0 >= 16) {
        HEAP32[$2_1 + 4 >> 2] = $5_1 | 3;
        $6_1 = $2_1 + $5_1 | 0;
        HEAP32[$6_1 + 4 >> 2] = $3_1 | 1;
        HEAP32[$3_1 + $6_1 >> 2] = $3_1;
        $1_1 = HEAP32[266143];
        if (!$1_1) {
         break block14
        }
        $0_1 = HEAP32[266145];
        $4_1 = HEAP32[266141];
        $7_1 = 1 << ($1_1 >>> 3);
        block15 : {
         if (!($4_1 & $7_1)) {
          HEAP32[266141] = $4_1 | $7_1;
          $4_1 = ($1_1 & -8) + 1064300 | 0;
          $1_1 = $4_1;
          break block15;
         }
         $4_1 = $1_1 & -8;
         $1_1 = $4_1 + 1064300 | 0;
         $4_1 = HEAP32[$4_1 + 1064308 >> 2];
        }
        HEAP32[$1_1 + 8 >> 2] = $0_1;
        HEAP32[$4_1 + 12 >> 2] = $0_1;
        HEAP32[$0_1 + 12 >> 2] = $1_1;
        HEAP32[$0_1 + 8 >> 2] = $4_1;
        break block14;
       }
       $0_1 = $3_1 + $5_1 | 0;
       HEAP32[$2_1 + 4 >> 2] = $0_1 | 3;
       $0_1 = $0_1 + $2_1 | 0;
       HEAP32[$0_1 + 4 >> 2] = HEAP32[$0_1 + 4 >> 2] | 1;
       break block16;
      }
      HEAP32[266145] = $6_1;
      HEAP32[266143] = $3_1;
     }
     $0_1 = $2_1 + 8 | 0;
     if (!$0_1) {
      break block1
     }
     break block;
    }
    $3_1 = 0 - $5_1 | 0;
    $2_1 = HEAP32[($7_1 << 2) + 1064156 >> 2];
    block20 : {
     block19 : {
      block17 : {
       if (!$2_1) {
        $1_1 = 0;
        $0_1 = 0;
        break block17;
       }
       $1_1 = 0;
       $4_1 = $5_1 << (($7_1 | 0) != 31 ? 25 - ($7_1 >>> 1 | 0) | 0 : 0);
       $0_1 = 0;
       while (1) {
        block18 : {
         $6_1 = HEAP32[$2_1 + 4 >> 2] & -8;
         if ($6_1 >>> 0 < $5_1 >>> 0) {
          break block18
         }
         $6_1 = $6_1 - $5_1 | 0;
         if ($6_1 >>> 0 >= $3_1 >>> 0) {
          break block18
         }
         $1_1 = $2_1;
         $3_1 = $6_1;
         if ($3_1) {
          break block18
         }
         $3_1 = 0;
         $0_1 = $1_1;
         break block19;
        }
        $6_1 = HEAP32[$2_1 + 20 >> 2];
        $2_1 = HEAP32[(($4_1 >>> 29 & 4) + $2_1 | 0) + 16 >> 2];
        $0_1 = $6_1 ? (($6_1 | 0) != ($2_1 | 0) ? $6_1 : $0_1) : $0_1;
        $4_1 = $4_1 << 1;
        if ($2_1) {
         continue
        }
        break;
       };
      }
      if (!($0_1 | $1_1)) {
       $1_1 = 0;
       $0_1 = 2 << $7_1;
       $0_1 = $8_1 & (0 - $0_1 | $0_1);
       if (!$0_1) {
        break block1
       }
       if ($0_1) {
        $0_1 = 31 - Math_clz32($0_1 - 1 ^ $0_1) | 0
       } else {
        $0_1 = 32
       }
       $0_1 = HEAP32[($0_1 << 2) + 1064156 >> 2];
      }
      if (!$0_1) {
       break block20
      }
     }
     while (1) {
      $4_1 = HEAP32[$0_1 + 4 >> 2] & -8;
      $6_1 = $4_1 - $5_1 | 0;
      $2_1 = $6_1 >>> 0 < $3_1 >>> 0;
      $4_1 = $4_1 >>> 0 < $5_1 >>> 0;
      $3_1 = $4_1 ? $3_1 : $2_1 ? $6_1 : $3_1;
      $1_1 = $4_1 ? $1_1 : $2_1 ? $0_1 : $1_1;
      $2_1 = HEAP32[$0_1 + 16 >> 2];
      if ($2_1) {
       $0_1 = $2_1
      } else {
       $0_1 = HEAP32[$0_1 + 20 >> 2]
      }
      if ($0_1) {
       continue
      }
      break;
     };
    }
    if (!$1_1) {
     break block1
    }
    $0_1 = HEAP32[266143];
    if ($0_1 >>> 0 >= $5_1 >>> 0 & $0_1 - $5_1 >>> 0 <= $3_1 >>> 0) {
     break block1
    }
    $7_1 = HEAP32[$1_1 + 24 >> 2];
    block22 : {
     block21 : {
      $0_1 = HEAP32[$1_1 + 12 >> 2];
      if (($1_1 | 0) == ($0_1 | 0)) {
       $0_1 = HEAP32[$1_1 + 20 >> 2];
       $2_1 = HEAP32[($0_1 ? 20 : 16) + $1_1 >> 2];
       if ($2_1) {
        break block21
       }
       $0_1 = 0;
       break block22;
      }
      $2_1 = HEAP32[$1_1 + 8 >> 2];
      HEAP32[$2_1 + 12 >> 2] = $0_1;
      HEAP32[$0_1 + 8 >> 2] = $2_1;
      break block22;
     }
     $4_1 = $0_1 ? $1_1 + 20 | 0 : $1_1 + 16 | 0;
     while (1) {
      $6_1 = $4_1;
      $0_1 = $2_1;
      $2_1 = HEAP32[$0_1 + 20 >> 2];
      $4_1 = $2_1 ? $0_1 + 20 | 0 : $0_1 + 16 | 0;
      $2_1 = HEAP32[($2_1 ? 20 : 16) + $0_1 >> 2];
      if ($2_1) {
       continue
      }
      break;
     };
     HEAP32[$6_1 >> 2] = 0;
    }
    block23 : {
     if (!$7_1) {
      break block23
     }
     block25 : {
      $2_1 = (HEAP32[$1_1 + 28 >> 2] << 2) + 1064156 | 0;
      block24 : {
       if (HEAP32[$2_1 >> 2] != ($1_1 | 0)) {
        if (HEAP32[$7_1 + 16 >> 2] != ($1_1 | 0)) {
         HEAP32[$7_1 + 20 >> 2] = $0_1;
         if ($0_1) {
          break block24
         }
         break block23;
        }
        HEAP32[$7_1 + 16 >> 2] = $0_1;
        if ($0_1) {
         break block24
        }
        break block23;
       }
       HEAP32[$2_1 >> 2] = $0_1;
       if (!$0_1) {
        break block25
       }
      }
      HEAP32[$0_1 + 24 >> 2] = $7_1;
      $2_1 = HEAP32[$1_1 + 16 >> 2];
      if ($2_1) {
       HEAP32[$0_1 + 16 >> 2] = $2_1;
       HEAP32[$2_1 + 24 >> 2] = $0_1;
      }
      $2_1 = HEAP32[$1_1 + 20 >> 2];
      if (!$2_1) {
       break block23
      }
      HEAP32[$0_1 + 20 >> 2] = $2_1;
      HEAP32[$2_1 + 24 >> 2] = $0_1;
      break block23;
     }
     (wasm2js_i32$0 = 1064568, wasm2js_i32$1 = HEAP32[266142] & __wasm_rotl_i32(HEAP32[$1_1 + 28 >> 2])), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
    }
    block26 : {
     if ($3_1 >>> 0 >= 16) {
      HEAP32[$1_1 + 4 >> 2] = $5_1 | 3;
      $0_1 = $1_1 + $5_1 | 0;
      HEAP32[$0_1 + 4 >> 2] = $3_1 | 1;
      HEAP32[$0_1 + $3_1 >> 2] = $3_1;
      if ($3_1 >>> 0 >= 256) {
       $99($0_1, $3_1);
       break block26;
      }
      $2_1 = HEAP32[266141];
      $4_1 = 1 << ($3_1 >>> 3);
      block27 : {
       if (!($2_1 & $4_1)) {
        HEAP32[266141] = $2_1 | $4_1;
        $3_1 = ($3_1 & 248) + 1064300 | 0;
        $2_1 = $3_1;
        break block27;
       }
       $4_1 = $3_1 & 248;
       $2_1 = $4_1 + 1064300 | 0;
       $3_1 = HEAP32[$4_1 + 1064308 >> 2];
      }
      HEAP32[$2_1 + 8 >> 2] = $0_1;
      HEAP32[$3_1 + 12 >> 2] = $0_1;
      HEAP32[$0_1 + 12 >> 2] = $2_1;
      HEAP32[$0_1 + 8 >> 2] = $3_1;
      break block26;
     }
     $0_1 = $3_1 + $5_1 | 0;
     HEAP32[$1_1 + 4 >> 2] = $0_1 | 3;
     $0_1 = $0_1 + $1_1 | 0;
     HEAP32[$0_1 + 4 >> 2] = HEAP32[$0_1 + 4 >> 2] | 1;
    }
    $0_1 = $1_1 + 8 | 0;
    if ($0_1) {
     break block
    }
   }
   block32 : {
    block40 : {
     block39 : {
      block38 : {
       block33 : {
        $1_1 = HEAP32[266143];
        if ($1_1 >>> 0 < $5_1 >>> 0) {
         $0_1 = HEAP32[266144];
         if ($0_1 >>> 0 <= $5_1 >>> 0) {
          $0_1 = $9_1 + 4 | 0;
          block29 : {
           block28 : {
            $1_1 = $5_1 + 65583 & -65536;
            if (!$1_1) {
             break block28
            }
            $4_1 = HEAPU8[1064609];
            HEAP8[1064609] = 1;
            $2_1 = 1064624;
            if ($1_1 >>> 0 > 49488) {
             break block28
            }
            if ($4_1) {
             break block28
            }
            $3_1 = 49488;
            break block29;
           }
           $2_1 = 0;
           $1_1 = ($1_1 >>> 16 | 0) + (($1_1 & 65535) != 0) | 0;
           $4_1 = __wasm_memory_grow($1_1 | 0);
           $3_1 = 0;
           if (($4_1 | 0) == -1) {
            break block29
           }
           $1_1 = $1_1 << 16;
           $2_1 = $4_1 << 16;
           $3_1 = ($2_1 | 0) == (0 - $1_1 | 0) ? $1_1 - 16 | 0 : $1_1;
          }
          $1_1 = $3_1;
          HEAP32[$0_1 + 8 >> 2] = 0;
          HEAP32[$0_1 + 4 >> 2] = $1_1;
          HEAP32[$0_1 >> 2] = $2_1;
          $1_1 = HEAP32[$9_1 + 4 >> 2];
          if (!$1_1) {
           $0_1 = 0;
           break block;
          }
          $6_1 = HEAP32[$9_1 + 12 >> 2];
          $4_1 = HEAP32[$9_1 + 8 >> 2];
          $0_1 = $4_1 + HEAP32[266147] | 0;
          HEAP32[266147] = $0_1;
          $2_1 = HEAP32[266148];
          HEAP32[266148] = $0_1 >>> 0 > $2_1 >>> 0 ? $0_1 : $2_1;
          block31 : {
           block30 : {
            $2_1 = HEAP32[266146];
            if ($2_1) {
             $0_1 = 1064284;
             while (1) {
              $3_1 = HEAP32[$0_1 >> 2];
              $7_1 = HEAP32[$0_1 + 4 >> 2];
              if (($1_1 | 0) == ($3_1 + $7_1 | 0)) {
               break block30
              }
              $0_1 = HEAP32[$0_1 + 8 >> 2];
              if ($0_1) {
               continue
              }
              break;
             };
             break block31;
            }
            $0_1 = HEAP32[266150];
            if (!($0_1 >>> 0 <= $1_1 >>> 0 ? $0_1 : 0)) {
             HEAP32[266150] = $1_1
            }
            HEAP32[266151] = 4095;
            HEAP32[266074] = $6_1;
            HEAP32[266072] = $4_1;
            HEAP32[266071] = $1_1;
            HEAP32[266078] = 1064300;
            HEAP32[266080] = 1064308;
            HEAP32[266077] = 1064300;
            HEAP32[266082] = 1064316;
            HEAP32[266079] = 1064308;
            HEAP32[266084] = 1064324;
            HEAP32[266081] = 1064316;
            HEAP32[266086] = 1064332;
            HEAP32[266083] = 1064324;
            HEAP32[266088] = 1064340;
            HEAP32[266085] = 1064332;
            HEAP32[266090] = 1064348;
            HEAP32[266087] = 1064340;
            HEAP32[266092] = 1064356;
            HEAP32[266089] = 1064348;
            HEAP32[266094] = 1064364;
            HEAP32[266091] = 1064356;
            HEAP32[266093] = 1064364;
            HEAP32[266096] = 1064372;
            HEAP32[266095] = 1064372;
            HEAP32[266098] = 1064380;
            HEAP32[266097] = 1064380;
            HEAP32[266100] = 1064388;
            HEAP32[266099] = 1064388;
            HEAP32[266102] = 1064396;
            HEAP32[266101] = 1064396;
            HEAP32[266104] = 1064404;
            HEAP32[266103] = 1064404;
            HEAP32[266106] = 1064412;
            HEAP32[266105] = 1064412;
            HEAP32[266108] = 1064420;
            HEAP32[266107] = 1064420;
            HEAP32[266110] = 1064428;
            HEAP32[266112] = 1064436;
            HEAP32[266109] = 1064428;
            HEAP32[266114] = 1064444;
            HEAP32[266111] = 1064436;
            HEAP32[266116] = 1064452;
            HEAP32[266113] = 1064444;
            HEAP32[266118] = 1064460;
            HEAP32[266115] = 1064452;
            HEAP32[266120] = 1064468;
            HEAP32[266117] = 1064460;
            HEAP32[266122] = 1064476;
            HEAP32[266119] = 1064468;
            HEAP32[266124] = 1064484;
            HEAP32[266121] = 1064476;
            HEAP32[266126] = 1064492;
            HEAP32[266123] = 1064484;
            HEAP32[266128] = 1064500;
            HEAP32[266125] = 1064492;
            HEAP32[266130] = 1064508;
            HEAP32[266127] = 1064500;
            HEAP32[266132] = 1064516;
            HEAP32[266129] = 1064508;
            HEAP32[266134] = 1064524;
            HEAP32[266131] = 1064516;
            HEAP32[266136] = 1064532;
            HEAP32[266133] = 1064524;
            HEAP32[266138] = 1064540;
            HEAP32[266135] = 1064532;
            HEAP32[266140] = 1064548;
            HEAP32[266137] = 1064540;
            $0_1 = $1_1 + 15 & -8;
            $2_1 = $0_1 - 8 | 0;
            HEAP32[266146] = $2_1;
            HEAP32[266139] = 1064548;
            $4_1 = $4_1 - 40 | 0;
            $0_1 = ($4_1 + ($1_1 - $0_1 | 0) | 0) + 8 | 0;
            HEAP32[266144] = $0_1;
            HEAP32[$2_1 + 4 >> 2] = $0_1 | 1;
            HEAP32[($1_1 + $4_1 | 0) + 4 >> 2] = 40;
            HEAP32[266149] = 2097152;
            break block32;
           }
           if ($1_1 >>> 0 <= $2_1 >>> 0) {
            break block31
           }
           if ($2_1 >>> 0 < $3_1 >>> 0) {
            break block31
           }
           $3_1 = HEAP32[$0_1 + 12 >> 2];
           if ($3_1 & 1) {
            break block31
           }
           if (($6_1 | 0) == ($3_1 >>> 1 | 0)) {
            break block33
           }
          }
          $0_1 = HEAP32[266150];
          HEAP32[266150] = $0_1 >>> 0 < $1_1 >>> 0 ? $0_1 : $1_1;
          $3_1 = $1_1 + $4_1 | 0;
          $0_1 = 1064284;
          block35 : {
           block34 : {
            while (1) {
             $7_1 = HEAP32[$0_1 >> 2];
             if (($7_1 | 0) != ($3_1 | 0)) {
              $0_1 = HEAP32[$0_1 + 8 >> 2];
              if ($0_1) {
               continue
              }
              break block34;
             }
             break;
            };
            $3_1 = HEAP32[$0_1 + 12 >> 2];
            if ($3_1 & 1) {
             break block34
            }
            if (($6_1 | 0) == ($3_1 >>> 1 | 0)) {
             break block35
            }
           }
           $0_1 = 1064284;
           while (1) {
            block36 : {
             $3_1 = HEAP32[$0_1 >> 2];
             if ($3_1 >>> 0 <= $2_1 >>> 0) {
              $7_1 = $3_1 + HEAP32[$0_1 + 4 >> 2] | 0;
              if ($7_1 >>> 0 > $2_1 >>> 0) {
               break block36
              }
             }
             $0_1 = HEAP32[$0_1 + 8 >> 2];
             continue;
            }
            break;
           };
           $0_1 = $1_1 + 15 & -8;
           $3_1 = $0_1 - 8 | 0;
           HEAP32[266146] = $3_1;
           $8_1 = $4_1 - 40 | 0;
           $0_1 = ($8_1 + ($1_1 - $0_1 | 0) | 0) + 8 | 0;
           HEAP32[266144] = $0_1;
           HEAP32[$3_1 + 4 >> 2] = $0_1 | 1;
           HEAP32[($1_1 + $8_1 | 0) + 4 >> 2] = 40;
           HEAP32[266149] = 2097152;
           $0_1 = ($7_1 - 32 & -8) - 8 | 0;
           $3_1 = $0_1 >>> 0 < $2_1 + 16 >>> 0 ? $2_1 : $0_1;
           HEAP32[$3_1 + 4 >> 2] = 27;
           $8_1 = HEAP32[266072];
           $11_1 = HEAP32[266071];
           $0_1 = HEAP32[266074];
           $10_1 = $3_1 + 16 | 0;
           HEAP32[$10_1 >> 2] = HEAP32[266073];
           HEAP32[$10_1 + 4 >> 2] = $0_1;
           $0_1 = $3_1 + 8 | 0;
           HEAP32[$0_1 >> 2] = $11_1;
           HEAP32[$0_1 + 4 >> 2] = $8_1;
           HEAP32[266074] = $6_1;
           HEAP32[266072] = $4_1;
           HEAP32[266071] = $1_1;
           HEAP32[266073] = $0_1;
           $0_1 = $3_1 + 28 | 0;
           while (1) {
            HEAP32[$0_1 >> 2] = 7;
            $0_1 = $0_1 + 4 | 0;
            if ($7_1 >>> 0 > $0_1 >>> 0) {
             continue
            }
            break;
           };
           if (($2_1 | 0) == ($3_1 | 0)) {
            break block32
           }
           HEAP32[$3_1 + 4 >> 2] = HEAP32[$3_1 + 4 >> 2] & -2;
           $0_1 = $3_1 - $2_1 | 0;
           HEAP32[$2_1 + 4 >> 2] = $0_1 | 1;
           HEAP32[$3_1 >> 2] = $0_1;
           if ($0_1 >>> 0 >= 256) {
            $99($2_1, $0_1);
            break block32;
           }
           $1_1 = HEAP32[266141];
           $4_1 = 1 << ($0_1 >>> 3);
           block37 : {
            if (!($1_1 & $4_1)) {
             HEAP32[266141] = $1_1 | $4_1;
             $0_1 = ($0_1 & 248) + 1064300 | 0;
             $1_1 = $0_1;
             break block37;
            }
            $0_1 = $0_1 & 248;
            $1_1 = $0_1 + 1064300 | 0;
            $0_1 = HEAP32[$0_1 + 1064308 >> 2];
           }
           HEAP32[$1_1 + 8 >> 2] = $2_1;
           HEAP32[$0_1 + 12 >> 2] = $2_1;
           HEAP32[$2_1 + 12 >> 2] = $1_1;
           HEAP32[$2_1 + 8 >> 2] = $0_1;
           break block32;
          }
          HEAP32[$0_1 >> 2] = $1_1;
          HEAP32[$0_1 + 4 >> 2] = $4_1 + HEAP32[$0_1 + 4 >> 2];
          $4_1 = ($1_1 + 15 & -8) - 8 | 0;
          HEAP32[$4_1 + 4 >> 2] = $5_1 | 3;
          $3_1 = ($7_1 + 15 & -8) - 8 | 0;
          $0_1 = $4_1 + $5_1 | 0;
          $5_1 = $3_1 - $0_1 | 0;
          if (HEAP32[266146] == ($3_1 | 0)) {
           break block38
          }
          if (HEAP32[266145] == ($3_1 | 0)) {
           break block39
          }
          $2_1 = HEAP32[$3_1 + 4 >> 2];
          if (($2_1 & 3) == 1) {
           $1_1 = $2_1 & -8;
           $97($3_1, $1_1);
           $5_1 = $1_1 + $5_1 | 0;
           $3_1 = $1_1 + $3_1 | 0;
           $2_1 = HEAP32[$3_1 + 4 >> 2];
          }
          HEAP32[$3_1 + 4 >> 2] = $2_1 & -2;
          HEAP32[$0_1 + 4 >> 2] = $5_1 | 1;
          HEAP32[$0_1 + $5_1 >> 2] = $5_1;
          if ($5_1 >>> 0 >= 256) {
           $99($0_1, $5_1);
           break block40;
          }
          $1_1 = HEAP32[266141];
          $2_1 = 1 << ($5_1 >>> 3);
          block41 : {
           if (!($1_1 & $2_1)) {
            HEAP32[266141] = $1_1 | $2_1;
            $5_1 = ($5_1 & 248) + 1064300 | 0;
            $3_1 = $5_1;
            break block41;
           }
           $1_1 = $5_1 & 248;
           $3_1 = $1_1 + 1064300 | 0;
           $5_1 = HEAP32[$1_1 + 1064308 >> 2];
          }
          HEAP32[$3_1 + 8 >> 2] = $0_1;
          HEAP32[$5_1 + 12 >> 2] = $0_1;
          HEAP32[$0_1 + 12 >> 2] = $3_1;
          HEAP32[$0_1 + 8 >> 2] = $5_1;
          break block40;
         }
         $1_1 = $0_1 - $5_1 | 0;
         HEAP32[266144] = $1_1;
         $0_1 = HEAP32[266146];
         $2_1 = $0_1 + $5_1 | 0;
         HEAP32[266146] = $2_1;
         HEAP32[$2_1 + 4 >> 2] = $1_1 | 1;
         HEAP32[$0_1 + 4 >> 2] = $5_1 | 3;
         $0_1 = $0_1 + 8 | 0;
         break block;
        }
        $0_1 = HEAP32[266145];
        $2_1 = $1_1 - $5_1 | 0;
        block42 : {
         if ($2_1 >>> 0 <= 15) {
          HEAP32[266145] = 0;
          HEAP32[266143] = 0;
          HEAP32[$0_1 + 4 >> 2] = $1_1 | 3;
          $1_1 = $0_1 + $1_1 | 0;
          HEAP32[$1_1 + 4 >> 2] = HEAP32[$1_1 + 4 >> 2] | 1;
          break block42;
         }
         HEAP32[266143] = $2_1;
         $4_1 = $0_1 + $5_1 | 0;
         HEAP32[266145] = $4_1;
         HEAP32[$4_1 + 4 >> 2] = $2_1 | 1;
         HEAP32[$0_1 + $1_1 >> 2] = $2_1;
         HEAP32[$0_1 + 4 >> 2] = $5_1 | 3;
        }
        $0_1 = $0_1 + 8 | 0;
        break block;
       }
       HEAP32[$0_1 + 4 >> 2] = $4_1 + $7_1;
       $0_1 = HEAP32[266146];
       $1_1 = $0_1 + 15 & -8;
       $2_1 = $1_1 - 8 | 0;
       HEAP32[266146] = $2_1;
       $4_1 = $4_1 + HEAP32[266144] | 0;
       $1_1 = ($4_1 + ($0_1 - $1_1 | 0) | 0) + 8 | 0;
       HEAP32[266144] = $1_1;
       HEAP32[$2_1 + 4 >> 2] = $1_1 | 1;
       HEAP32[($0_1 + $4_1 | 0) + 4 >> 2] = 40;
       HEAP32[266149] = 2097152;
       break block32;
      }
      HEAP32[266146] = $0_1;
      $1_1 = HEAP32[266144] + $5_1 | 0;
      HEAP32[266144] = $1_1;
      HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
      break block40;
     }
     HEAP32[266145] = $0_1;
     $1_1 = HEAP32[266143] + $5_1 | 0;
     HEAP32[266143] = $1_1;
     HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
     HEAP32[$0_1 + $1_1 >> 2] = $1_1;
    }
    $0_1 = $4_1 + 8 | 0;
    break block;
   }
   $0_1 = 0;
   $1_1 = HEAP32[266144];
   if ($1_1 >>> 0 <= $5_1 >>> 0) {
    break block
   }
   $1_1 = $1_1 - $5_1 | 0;
   HEAP32[266144] = $1_1;
   $0_1 = HEAP32[266146];
   $2_1 = $0_1 + $5_1 | 0;
   HEAP32[266146] = $2_1;
   HEAP32[$2_1 + 4 >> 2] = $1_1 | 1;
   HEAP32[$0_1 + 4 >> 2] = $5_1 | 3;
   $0_1 = $0_1 + 8 | 0;
  }
  global$0 = $9_1 + 16 | 0;
  return $0_1;
 }
 
 function $95($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0;
  block : {
   $2_1 = HEAP32[$0_1 - 4 >> 2];
   $3_1 = $2_1 & -8;
   $2_1 = $2_1 & 3;
   if ($3_1 >>> 0 >= ($2_1 ? 4 : 8) + $1_1 >>> 0) {
    if ($1_1 + 39 >>> 0 < $3_1 >>> 0 ? $2_1 : 0) {
     break block
    }
    $96($0_1);
    return;
   }
   $127(1059860, 46, 1059908);
   wasm2js_trap();
  }
  $127(1059924, 46, 1059972);
  wasm2js_trap();
 }
 
 function $96($0_1) {
  var $1_1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0;
  $1_1 = $0_1 - 8 | 0;
  $3_1 = HEAP32[$0_1 - 4 >> 2];
  $0_1 = $3_1 & -8;
  $2_1 = $1_1 + $0_1 | 0;
  block1 : {
   block : {
    if ($3_1 & 1) {
     break block
    }
    if (!($3_1 & 2)) {
     break block1
    }
    $3_1 = HEAP32[$1_1 >> 2];
    $0_1 = $3_1 + $0_1 | 0;
    $1_1 = $1_1 - $3_1 | 0;
    if (($1_1 | 0) == HEAP32[266145]) {
     if ((HEAP32[$2_1 + 4 >> 2] & 3) != 3) {
      break block
     }
     HEAP32[266143] = $0_1;
     HEAP32[$2_1 + 4 >> 2] = HEAP32[$2_1 + 4 >> 2] & -2;
     HEAP32[$1_1 + 4 >> 2] = $0_1 | 1;
     HEAP32[$2_1 >> 2] = $0_1;
     return;
    }
    $97($1_1, $3_1);
   }
   block8 : {
    block5 : {
     block7 : {
      block6 : {
       block3 : {
        block2 : {
         $3_1 = HEAP32[$2_1 + 4 >> 2];
         block4 : {
          if (!($3_1 & 2)) {
           if (($2_1 | 0) == HEAP32[266146]) {
            break block2
           }
           if (($2_1 | 0) == HEAP32[266145]) {
            break block3
           }
           $4_1 = $2_1;
           $2_1 = $3_1 & -8;
           $97($4_1, $2_1);
           $0_1 = $0_1 + $2_1 | 0;
           HEAP32[$1_1 + 4 >> 2] = $0_1 | 1;
           HEAP32[$0_1 + $1_1 >> 2] = $0_1;
           if (HEAP32[266145] != ($1_1 | 0)) {
            break block4
           }
           HEAP32[266143] = $0_1;
           return;
          }
          HEAP32[$2_1 + 4 >> 2] = $3_1 & -2;
          HEAP32[$1_1 + 4 >> 2] = $0_1 | 1;
          HEAP32[$0_1 + $1_1 >> 2] = $0_1;
         }
         if ($0_1 >>> 0 < 256) {
          break block5
         }
         $99($1_1, $0_1);
         $0_1 = HEAP32[266151] - 1 | 0;
         HEAP32[266151] = $0_1;
         if ($0_1) {
          break block1
         }
         $0_1 = HEAP32[266073];
         if ($0_1) {
          break block6
         }
         $0_1 = 4095;
         break block7;
        }
        HEAP32[266146] = $1_1;
        $0_1 = HEAP32[266144] + $0_1 | 0;
        HEAP32[266144] = $0_1;
        HEAP32[$1_1 + 4 >> 2] = $0_1 | 1;
        if (HEAP32[266145] == ($1_1 | 0)) {
         HEAP32[266143] = 0;
         HEAP32[266145] = 0;
        }
        $2_1 = HEAP32[266149];
        if ($2_1 >>> 0 >= $0_1 >>> 0) {
         break block1
        }
        $0_1 = HEAP32[266146];
        if (!$0_1) {
         break block1
        }
        $3_1 = HEAP32[266144];
        if ($3_1 >>> 0 < 41) {
         break block8
        }
        $1_1 = 1064284;
        while (1) {
         $4_1 = HEAP32[$1_1 >> 2];
         if ($0_1 >>> 0 >= $4_1 >>> 0 & $0_1 >>> 0 < HEAP32[$1_1 + 4 >> 2] + $4_1 >>> 0) {
          break block8
         }
         $1_1 = HEAP32[$1_1 + 8 >> 2];
         continue;
        };
       }
       HEAP32[266145] = $1_1;
       $0_1 = HEAP32[266143] + $0_1 | 0;
       HEAP32[266143] = $0_1;
       HEAP32[$1_1 + 4 >> 2] = $0_1 | 1;
       HEAP32[$0_1 + $1_1 >> 2] = $0_1;
       return;
      }
      $1_1 = 0;
      while (1) {
       $1_1 = $1_1 + 1 | 0;
       $0_1 = HEAP32[$0_1 + 8 >> 2];
       if ($0_1) {
        continue
       }
       break;
      };
      $0_1 = $1_1 >>> 0 <= 4095 ? 4095 : $1_1;
     }
     HEAP32[266151] = $0_1;
     return;
    }
    $2_1 = HEAP32[266141];
    $3_1 = 1 << ($0_1 >>> 3);
    block9 : {
     if (!($2_1 & $3_1)) {
      HEAP32[266141] = $2_1 | $3_1;
      $0_1 = ($0_1 & 248) + 1064300 | 0;
      $2_1 = $0_1;
      break block9;
     }
     $0_1 = $0_1 & 248;
     $2_1 = $0_1 + 1064300 | 0;
     $0_1 = HEAP32[$0_1 + 1064308 >> 2];
    }
    HEAP32[$2_1 + 8 >> 2] = $1_1;
    HEAP32[$0_1 + 12 >> 2] = $1_1;
    HEAP32[$1_1 + 12 >> 2] = $2_1;
    HEAP32[$1_1 + 8 >> 2] = $0_1;
    return;
   }
   $0_1 = HEAP32[266073];
   if ($0_1) {
    $1_1 = 0;
    while (1) {
     $1_1 = $1_1 + 1 | 0;
     $0_1 = HEAP32[$0_1 + 8 >> 2];
     if ($0_1) {
      continue
     }
     break;
    };
    $0_1 = $1_1 >>> 0 <= 4095 ? 4095 : $1_1;
   } else {
    $0_1 = 4095
   }
   HEAP32[266151] = $0_1;
   if ($2_1 >>> 0 >= $3_1 >>> 0) {
    break block1
   }
   HEAP32[266149] = -1;
  }
 }
 
 function $97($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, wasm2js_i32$0 = 0, wasm2js_i32$1 = 0;
  $2_1 = HEAP32[$0_1 + 12 >> 2];
  block5 : {
   block2 : {
    block4 : {
     if ($1_1 >>> 0 >= 256) {
      $3_1 = HEAP32[$0_1 + 24 >> 2];
      block1 : {
       block : {
        if (($0_1 | 0) == ($2_1 | 0)) {
         $2_1 = HEAP32[$0_1 + 20 >> 2];
         $1_1 = HEAP32[($2_1 ? 20 : 16) + $0_1 >> 2];
         if ($1_1) {
          break block
         }
         $2_1 = 0;
         break block1;
        }
        $1_1 = HEAP32[$0_1 + 8 >> 2];
        HEAP32[$1_1 + 12 >> 2] = $2_1;
        HEAP32[$2_1 + 8 >> 2] = $1_1;
        break block1;
       }
       $4_1 = $2_1 ? $0_1 + 20 | 0 : $0_1 + 16 | 0;
       while (1) {
        $5_1 = $4_1;
        $2_1 = $1_1;
        $1_1 = HEAP32[$2_1 + 20 >> 2];
        $4_1 = $1_1 ? $2_1 + 20 | 0 : $2_1 + 16 | 0;
        $1_1 = HEAP32[($1_1 ? 20 : 16) + $2_1 >> 2];
        if ($1_1) {
         continue
        }
        break;
       };
       HEAP32[$5_1 >> 2] = 0;
      }
      if (!$3_1) {
       break block2
      }
      block3 : {
       $1_1 = (HEAP32[$0_1 + 28 >> 2] << 2) + 1064156 | 0;
       if (HEAP32[$1_1 >> 2] != ($0_1 | 0)) {
        if (HEAP32[$3_1 + 16 >> 2] == ($0_1 | 0)) {
         break block3
        }
        HEAP32[$3_1 + 20 >> 2] = $2_1;
        if ($2_1) {
         break block4
        }
        break block2;
       }
       HEAP32[$1_1 >> 2] = $2_1;
       if (!$2_1) {
        break block5
       }
       break block4;
      }
      HEAP32[$3_1 + 16 >> 2] = $2_1;
      if ($2_1) {
       break block4
      }
      break block2;
     }
     $0_1 = HEAP32[$0_1 + 8 >> 2];
     if (($0_1 | 0) != ($2_1 | 0)) {
      HEAP32[$0_1 + 12 >> 2] = $2_1;
      HEAP32[$2_1 + 8 >> 2] = $0_1;
      return;
     }
     (wasm2js_i32$0 = 1064564, wasm2js_i32$1 = HEAP32[266141] & __wasm_rotl_i32($1_1 >>> 3 | 0)), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
     return;
    }
    HEAP32[$2_1 + 24 >> 2] = $3_1;
    $1_1 = HEAP32[$0_1 + 16 >> 2];
    if ($1_1) {
     HEAP32[$2_1 + 16 >> 2] = $1_1;
     HEAP32[$1_1 + 24 >> 2] = $2_1;
    }
    $0_1 = HEAP32[$0_1 + 20 >> 2];
    if (!$0_1) {
     break block2
    }
    HEAP32[$2_1 + 20 >> 2] = $0_1;
    HEAP32[$0_1 + 24 >> 2] = $2_1;
    return;
   }
   return;
  }
  (wasm2js_i32$0 = 1064568, wasm2js_i32$1 = HEAP32[266142] & __wasm_rotl_i32(HEAP32[$0_1 + 28 >> 2])), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
 }
 
 function $98($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0;
  $2_1 = $0_1 + $1_1 | 0;
  block3 : {
   $3_1 = HEAP32[$0_1 + 4 >> 2];
   block1 : {
    block : {
     if ($3_1 & 1) {
      break block
     }
     if (!($3_1 & 2)) {
      break block1
     }
     $3_1 = HEAP32[$0_1 >> 2];
     $1_1 = $3_1 + $1_1 | 0;
     $0_1 = $0_1 - $3_1 | 0;
     if (($0_1 | 0) == HEAP32[266145]) {
      if ((HEAP32[$2_1 + 4 >> 2] & 3) != 3) {
       break block
      }
      HEAP32[266143] = $1_1;
      HEAP32[$2_1 + 4 >> 2] = HEAP32[$2_1 + 4 >> 2] & -2;
      HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
      HEAP32[$2_1 >> 2] = $1_1;
      return;
     }
     $97($0_1, $3_1);
    }
    block2 : {
     $3_1 = HEAP32[$2_1 + 4 >> 2];
     block4 : {
      if (!($3_1 & 2)) {
       if (($2_1 | 0) == HEAP32[266146]) {
        break block2
       }
       if (($2_1 | 0) == HEAP32[266145]) {
        break block3
       }
       $4_1 = $2_1;
       $2_1 = $3_1 & -8;
       $97($4_1, $2_1);
       $1_1 = $1_1 + $2_1 | 0;
       HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
       HEAP32[$0_1 + $1_1 >> 2] = $1_1;
       if (HEAP32[266145] != ($0_1 | 0)) {
        break block4
       }
       HEAP32[266143] = $1_1;
       return;
      }
      HEAP32[$2_1 + 4 >> 2] = $3_1 & -2;
      HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
      HEAP32[$0_1 + $1_1 >> 2] = $1_1;
     }
     if ($1_1 >>> 0 >= 256) {
      $99($0_1, $1_1);
      return;
     }
     $2_1 = HEAP32[266141];
     $3_1 = 1 << ($1_1 >>> 3);
     block5 : {
      if (!($2_1 & $3_1)) {
       HEAP32[266141] = $2_1 | $3_1;
       $1_1 = ($1_1 & 248) + 1064300 | 0;
       $2_1 = $1_1;
       break block5;
      }
      $1_1 = $1_1 & 248;
      $2_1 = $1_1 + 1064300 | 0;
      $1_1 = HEAP32[$1_1 + 1064308 >> 2];
     }
     HEAP32[$2_1 + 8 >> 2] = $0_1;
     HEAP32[$1_1 + 12 >> 2] = $0_1;
     HEAP32[$0_1 + 12 >> 2] = $2_1;
     HEAP32[$0_1 + 8 >> 2] = $1_1;
     return;
    }
    HEAP32[266146] = $0_1;
    $1_1 = HEAP32[266144] + $1_1 | 0;
    HEAP32[266144] = $1_1;
    HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
    if (HEAP32[266145] != ($0_1 | 0)) {
     break block1
    }
    HEAP32[266143] = 0;
    HEAP32[266145] = 0;
   }
   return;
  }
  HEAP32[266145] = $0_1;
  $1_1 = HEAP32[266143] + $1_1 | 0;
  HEAP32[266143] = $1_1;
  HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
  HEAP32[$0_1 + $1_1 >> 2] = $1_1;
 }
 
 function $99($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0;
  HEAP32[$0_1 + 16 >> 2] = 0;
  HEAP32[$0_1 + 20 >> 2] = 0;
  $2_1 = $0_1;
  $3_1 = $1_1 >>> 8 | 0;
  $0_1 = 0;
  block : {
   if (!$3_1) {
    break block
   }
   $0_1 = 31;
   if ($1_1 >>> 0 >= 16777216) {
    break block
   }
   $0_1 = Math_clz32($3_1);
   $0_1 = ($1_1 >>> 38 - $0_1 & 1 | $0_1 << 1) ^ 62;
  }
  HEAP32[$2_1 + 28 >> 2] = $0_1;
  $3_1 = ($0_1 << 2) + 1064156 | 0;
  $4_1 = 1 << $0_1;
  if (!($4_1 & HEAP32[266142])) {
   HEAP32[$3_1 >> 2] = $2_1;
   HEAP32[$2_1 + 24 >> 2] = $3_1;
   HEAP32[$2_1 + 12 >> 2] = $2_1;
   HEAP32[$2_1 + 8 >> 2] = $2_1;
   HEAP32[266142] = $4_1 | HEAP32[266142];
   return;
  }
  block2 : {
   $3_1 = HEAP32[$3_1 >> 2];
   block1 : {
    if ((HEAP32[$3_1 + 4 >> 2] & -8) == ($1_1 | 0)) {
     $0_1 = $3_1;
     break block1;
    }
    $4_1 = $1_1 << (($0_1 | 0) != 31 ? 25 - ($0_1 >>> 1 | 0) | 0 : 0);
    while (1) {
     $5_1 = ($4_1 >>> 29 & 4) + $3_1 | 0;
     $0_1 = HEAP32[$5_1 + 16 >> 2];
     if (!$0_1) {
      break block2
     }
     $4_1 = $4_1 << 1;
     $3_1 = $0_1;
     if ((HEAP32[$0_1 + 4 >> 2] & -8) != ($1_1 | 0)) {
      continue
     }
     break;
    };
   }
   $1_1 = HEAP32[$0_1 + 8 >> 2];
   HEAP32[$1_1 + 12 >> 2] = $2_1;
   HEAP32[$0_1 + 8 >> 2] = $2_1;
   HEAP32[$2_1 + 24 >> 2] = 0;
   HEAP32[$2_1 + 12 >> 2] = $0_1;
   HEAP32[$2_1 + 8 >> 2] = $1_1;
   return;
  }
  HEAP32[$5_1 + 16 >> 2] = $2_1;
  HEAP32[$2_1 + 24 >> 2] = $3_1;
  HEAP32[$2_1 + 12 >> 2] = $2_1;
  HEAP32[$2_1 + 8 >> 2] = $2_1;
 }
 
 function $100($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $1_1 = HEAP32[264964];
  HEAP32[$0_1 + 8 >> 2] = 0 | HEAP32[264963];
  HEAP32[$0_1 + 12 >> 2] = $1_1;
  $1_1 = HEAP32[264962];
  HEAP32[$0_1 >> 2] = HEAP32[264961];
  HEAP32[$0_1 + 4 >> 2] = $1_1;
 }
 
 function $101($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $1_1 = HEAP32[264960];
  HEAP32[$0_1 + 8 >> 2] = 0 | HEAP32[264959];
  HEAP32[$0_1 + 12 >> 2] = $1_1;
  $1_1 = HEAP32[264958];
  HEAP32[$0_1 >> 2] = HEAP32[264957];
  HEAP32[$0_1 + 4 >> 2] = $1_1;
 }
 
 function $102($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  if (HEAP32[$0_1 >> 2] != -1) {
   return FUNCTION_TABLE[HEAP32[HEAP32[$1_1 + 4 >> 2] + 12 >> 2]](HEAP32[$1_1 >> 2], HEAP32[$0_1 + 4 >> 2], HEAP32[$0_1 + 8 >> 2]) | 0
  }
  $0_1 = HEAP32[HEAP32[$0_1 + 12 >> 2] >> 2];
  return $133(HEAP32[$1_1 >> 2], HEAP32[$1_1 + 4 >> 2], HEAP32[$0_1 >> 2], HEAP32[$0_1 + 4 >> 2]) | 0;
 }
 
 function $103($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  HEAP32[$0_1 + 4 >> 2] = 1060032;
  HEAP32[$0_1 >> 2] = $1_1;
 }
 
 function $104($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0;
  $2_1 = $0_1;
  $0_1 = HEAP32[$1_1 + 4 >> 2];
  HEAP32[$2_1 >> 2] = HEAP32[$1_1 >> 2];
  HEAP32[$2_1 + 4 >> 2] = $0_1;
 }
 
 function $105($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0, $3_1 = 0;
  $2_1 = HEAP32[$1_1 + 4 >> 2];
  $3_1 = HEAP32[$1_1 >> 2];
  $1_1 = $92(8, 4);
  if (!$1_1) {
   $120(4, 8);
   wasm2js_trap();
  }
  HEAP32[$1_1 + 4 >> 2] = $2_1;
  HEAP32[$1_1 >> 2] = $3_1;
  HEAP32[$0_1 + 4 >> 2] = 1060032;
  HEAP32[$0_1 >> 2] = $1_1;
 }
 
 function $106($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  block : {
   if (!HEAPU8[HEAP32[$0_1 >> 2]]) {
    $0_1 = $142($1_1, 1063626, 5);
    break block;
   }
   $0_1 = $142($1_1, 1063631, 4);
  }
  return $0_1 | 0;
 }
 
 function $107($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  return FUNCTION_TABLE[HEAP32[HEAP32[$1_1 + 4 >> 2] + 12 >> 2]](HEAP32[$1_1 >> 2], HEAP32[$0_1 >> 2], HEAP32[$0_1 + 4 >> 2]) | 0;
 }
 
 function $108($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0;
  $5_1 = HEAP32[$0_1 + 8 >> 2];
  $3_1 = 1;
  block : {
   if ($1_1 >>> 0 < 128) {
    break block
   }
   $3_1 = 2;
   if ($1_1 >>> 0 < 2048) {
    break block
   }
   $3_1 = $1_1 >>> 0 < 65536 ? 3 : 4;
  }
  if ($3_1 >>> 0 > HEAP32[$0_1 >> 2] - $5_1 >>> 0) {
   $88($0_1, $5_1, $3_1)
  }
  $2_1 = HEAP32[$0_1 + 4 >> 2] + $5_1 | 0;
  block1 : {
   if ($1_1 >>> 0 >= 128) {
    $6_1 = $1_1 & 63 | -128;
    $4_1 = $1_1 >>> 6 | 0;
    if ($1_1 >>> 0 < 2048) {
     HEAP8[$2_1 + 1 | 0] = $6_1;
     HEAP8[$2_1 | 0] = $4_1 | 192;
     break block1;
    }
    $7_1 = $1_1 >>> 12 | 0;
    $4_1 = $4_1 & 63 | -128;
    if ($1_1 >>> 0 <= 65535) {
     HEAP8[$2_1 + 2 | 0] = $6_1;
     HEAP8[$2_1 + 1 | 0] = $4_1;
     HEAP8[$2_1 | 0] = $7_1 | 224;
     break block1;
    }
    HEAP8[$2_1 + 3 | 0] = $6_1;
    HEAP8[$2_1 + 2 | 0] = $4_1;
    HEAP8[$2_1 + 1 | 0] = $7_1 & 63 | -128;
    HEAP8[$2_1 | 0] = $1_1 >>> 18 | -16;
    break block1;
   }
   HEAP8[$2_1 | 0] = $1_1;
  }
  HEAP32[$0_1 + 8 >> 2] = $5_1 + $3_1;
  return 0;
 }
 
 function $109($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  var $3_1 = 0;
  $3_1 = HEAP32[$0_1 + 8 >> 2];
  block1 : {
   block : {
    if (HEAP32[$0_1 >> 2] - $3_1 >>> 0 < $2_1 >>> 0) {
     $88($0_1, $3_1, $2_1);
     $3_1 = HEAP32[$0_1 + 8 >> 2];
     break block;
    }
    if (!$2_1) {
     break block1
    }
   }
   if (!$2_1) {
    break block1
   }
   $159(HEAP32[$0_1 + 4 >> 2] + $3_1 | 0, $1_1, $2_1);
  }
  HEAP32[$0_1 + 8 >> 2] = $2_1 + $3_1;
  return 0;
 }
 
 function $110($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0;
  $2_1 = global$0 - 32 | 0;
  global$0 = $2_1;
  if (HEAP32[$1_1 >> 2] == -1) {
   $3_1 = HEAP32[$1_1 + 12 >> 2];
   HEAP32[$2_1 + 28 >> 2] = 0;
   HEAP32[$2_1 + 20 >> 2] = 0;
   HEAP32[$2_1 + 24 >> 2] = 1;
   $3_1 = HEAP32[$3_1 >> 2];
   $133($2_1 + 20 | 0, 1059748, HEAP32[$3_1 >> 2], HEAP32[$3_1 + 4 >> 2]);
   $4_1 = HEAP32[$2_1 + 28 >> 2];
   HEAP32[$2_1 + 16 >> 2] = $4_1;
   $3_1 = HEAP32[$2_1 + 24 >> 2];
   $5_1 = HEAP32[$2_1 + 20 >> 2];
   HEAP32[$2_1 + 8 >> 2] = $5_1;
   HEAP32[$2_1 + 12 >> 2] = $3_1;
   HEAP32[$1_1 + 8 >> 2] = $4_1;
   HEAP32[$1_1 >> 2] = $5_1;
   HEAP32[$1_1 + 4 >> 2] = $3_1;
  }
  HEAP32[$0_1 + 4 >> 2] = 1060048;
  HEAP32[$0_1 >> 2] = $1_1;
  global$0 = $2_1 + 32 | 0;
 }
 
 function $111($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0;
  $2_1 = global$0 - 32 | 0;
  global$0 = $2_1;
  if (HEAP32[$1_1 >> 2] == -1) {
   $3_1 = HEAP32[$1_1 + 12 >> 2];
   HEAP32[$2_1 + 24 >> 2] = 0;
   HEAP32[$2_1 + 16 >> 2] = 0;
   HEAP32[$2_1 + 20 >> 2] = 1;
   $3_1 = HEAP32[$3_1 >> 2];
   $133($2_1 + 16 | 0, 1059748, HEAP32[$3_1 >> 2], HEAP32[$3_1 + 4 >> 2]);
   $4_1 = HEAP32[$2_1 + 24 >> 2];
   HEAP32[$2_1 + 8 >> 2] = $4_1;
   $3_1 = HEAP32[$2_1 + 20 >> 2];
   $5_1 = HEAP32[$2_1 + 16 >> 2];
   HEAP32[$2_1 >> 2] = $5_1;
   HEAP32[$2_1 + 4 >> 2] = $3_1;
   HEAP32[$1_1 + 8 >> 2] = $4_1;
   HEAP32[$1_1 >> 2] = $5_1;
   HEAP32[$1_1 + 4 >> 2] = $3_1;
  }
  $4_1 = HEAP32[$1_1 + 8 >> 2];
  HEAP32[$1_1 + 8 >> 2] = 0;
  $5_1 = HEAP32[$1_1 >> 2];
  $3_1 = HEAP32[$1_1 + 4 >> 2];
  HEAP32[$1_1 >> 2] = 0;
  HEAP32[$1_1 + 4 >> 2] = 1;
  HEAP32[$2_1 + 24 >> 2] = $4_1;
  HEAP32[$2_1 + 16 >> 2] = $5_1;
  HEAP32[$2_1 + 20 >> 2] = $3_1;
  $1_1 = $92(12, 4);
  if (!$1_1) {
   $120(4, 12);
   wasm2js_trap();
  }
  HEAP32[$1_1 + 8 >> 2] = HEAP32[$2_1 + 24 >> 2];
  $4_1 = HEAP32[$2_1 + 20 >> 2];
  HEAP32[$1_1 >> 2] = HEAP32[$2_1 + 16 >> 2];
  HEAP32[$1_1 + 4 >> 2] = $4_1;
  HEAP32[$0_1 + 4 >> 2] = 1060048;
  HEAP32[$0_1 >> 2] = $1_1;
  global$0 = $2_1 + 32 | 0;
 }
 
 function $112($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  HEAP32[$0_1 >> 2] = 0;
 }
 
 function $113($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  return $133($0_1, 1059748, $1_1, $2_1) | 0;
 }
 
 function $114($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  return $142($1_1, HEAP32[$0_1 >> 2], HEAP32[$0_1 + 4 >> 2]) | 0;
 }
 
 function $115() {
  $132(1060120, 57, 1060148);
  wasm2js_trap();
 }
 
 function $116($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0;
  $3_1 = global$0 - 16 | 0;
  global$0 = $3_1;
  $1_1 = $1_1 + $2_1 | 0;
  if ($1_1 >>> 0 < $2_1 >>> 0) {
   $117(0, 0);
   wasm2js_trap();
  }
  $2_1 = HEAP32[$0_1 >> 2];
  $4_1 = $2_1 << 1;
  $1_1 = $1_1 >>> 0 > $4_1 >>> 0 ? $1_1 : $4_1;
  $1_1 = $1_1 >>> 0 <= 8 ? 8 : $1_1;
  $118($3_1 + 4 | 0, $2_1, HEAP32[$0_1 + 4 >> 2], $1_1);
  if (HEAP32[$3_1 + 4 >> 2] == 1) {
   $117(HEAP32[$3_1 + 8 >> 2], HEAP32[$3_1 + 12 >> 2]);
   wasm2js_trap();
  }
  $2_1 = HEAP32[$3_1 + 8 >> 2];
  HEAP32[$0_1 >> 2] = $1_1;
  HEAP32[$0_1 + 4 >> 2] = $2_1;
  global$0 = $3_1 + 16 | 0;
 }
 
 function $117($0_1, $1_1) {
  if ($0_1) {
   $120($0_1, $1_1);
   wasm2js_trap();
  }
  $132(1060164, 35, 1060184);
  wasm2js_trap();
 }
 
 function $118($0_1, $1_1, $2_1, $3_1) {
  block : {
   if (($3_1 | 0) < 0) {
    $1_1 = 1;
    $3_1 = 0;
    $2_1 = 4;
    break block;
   }
   block3 : {
    block2 : {
     block1 : {
      if ($1_1) {
       $1_1 = $87($2_1, $1_1, 1, $3_1);
       break block1;
      }
      if (!$3_1) {
       $1_1 = 1;
       break block2;
      }
      $1_1 = $92($3_1, 1);
     }
     if ($1_1) {
      break block2
     }
     HEAP32[$0_1 + 4 >> 2] = 1;
     $1_1 = 1;
     break block3;
    }
    HEAP32[$0_1 + 4 >> 2] = $1_1;
    $1_1 = 0;
   }
   $2_1 = 8;
  }
  HEAP32[$2_1 + $0_1 >> 2] = $3_1;
  HEAP32[$0_1 >> 2] = $1_1;
 }
 
 function $119($0_1) {
  var $1_1 = 0, $2_1 = 0, $3_1 = 0;
  $1_1 = global$0 - 16 | 0;
  global$0 = $1_1;
  $3_1 = HEAP32[$0_1 >> 2];
  $2_1 = $3_1 << 1;
  $2_1 = $2_1 >>> 0 <= 8 ? 8 : $2_1;
  $118($1_1 + 4 | 0, $3_1, HEAP32[$0_1 + 4 >> 2], $2_1);
  if (HEAP32[$1_1 + 4 >> 2] == 1) {
   $117(HEAP32[$1_1 + 8 >> 2], HEAP32[$1_1 + 12 >> 2]);
   wasm2js_trap();
  }
  $3_1 = HEAP32[$1_1 + 8 >> 2];
  HEAP32[$0_1 >> 2] = $2_1;
  HEAP32[$0_1 + 4 >> 2] = $3_1;
  global$0 = $1_1 + 16 | 0;
 }
 
 function $120($0_1, $1_1) {
  var $2_1 = 0;
  $2_1 = global$0 - 16 | 0;
  global$0 = $2_1;
  HEAP32[$2_1 + 12 >> 2] = $1_1;
  HEAP32[$2_1 + 8 >> 2] = $0_1;
  $0_1 = $2_1 + 8 | 0;
  $1_1 = HEAP32[$0_1 >> 2];
  $2_1 = HEAP32[$0_1 + 4 >> 2];
  $0_1 = HEAP32[266034];
  FUNCTION_TABLE[($0_1 ? $0_1 : 6) | 0]($1_1, $2_1);
  wasm2js_trap();
 }
 
 function $121($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0;
  $5_1 = global$0 - 16 | 0;
  global$0 = $5_1;
  block6 : {
   block3 : {
    block5 : {
     block4 : {
      block1 : {
       block : {
        if ($2_1 & 1) {
         $3_1 = $2_1 >>> 1 | 0;
         break block;
        }
        $3_1 = HEAPU8[$1_1 | 0];
        if (!$3_1) {
         break block1
        }
        $4_1 = $1_1;
        while (1) {
         $4_1 = $4_1 + 1 | 0;
         block2 : {
          if ($3_1 << 24 >> 24 < 0) {
           if (($3_1 & 255) == 128) {
            $3_1 = HEAPU8[$4_1 | 0] | HEAPU8[$4_1 + 1 | 0] << 8;
            $6_1 = $3_1 + $6_1 | 0;
            $4_1 = ($3_1 + $4_1 | 0) + 2 | 0;
            break block2;
           }
           $8_1 = ($3_1 & 3) << 24;
           $4_1 = (($4_1 + (($8_1 << 5 & 1073741824 | $8_1 << 7) >>> 29 | 0) | 0) + ($3_1 >>> 1 & 2) | 0) + ($3_1 >>> 2 & 2) | 0;
           $7_1 = !$6_1 | $7_1;
           break block2;
          }
          $3_1 = $3_1 & 255;
          $4_1 = $3_1 + $4_1 | 0;
          $6_1 = $3_1 + $6_1 | 0;
         }
         $3_1 = HEAPU8[$4_1 | 0];
         if ($3_1) {
          continue
         }
         break;
        };
        $3_1 = 0;
        if ($6_1 >>> 0 < 16 & $7_1) {
         break block
        }
        $7_1 = 0;
        $3_1 = $6_1 << 1;
        if (($3_1 | 0) < 0) {
         break block3
        }
       }
       if ($3_1) {
        break block4
       }
      }
      $4_1 = 1;
      $3_1 = 0;
      break block5;
     }
     $7_1 = 1;
     $4_1 = $92($3_1, 1);
     if (!$4_1) {
      break block3
     }
    }
    HEAP32[$5_1 + 8 >> 2] = 0;
    HEAP32[$5_1 + 4 >> 2] = $4_1;
    HEAP32[$5_1 >> 2] = $3_1;
    if (!$133($5_1, 1060200, $1_1, $2_1)) {
     break block6
    }
    $0_1 = global$0 - 32 | 0;
    global$0 = $0_1;
    HEAP32[$0_1 + 4 >> 2] = 86;
    HEAP32[$0_1 >> 2] = 1060240;
    HEAP32[$0_1 + 12 >> 2] = 1060224;
    HEAP32[$0_1 + 8 >> 2] = $5_1 + 15;
    HEAP32[$0_1 + 24 >> 2] = $0_1 + 8;
    HEAP32[$0_1 + 28 >> 2] = 28;
    HEAP32[$0_1 + 16 >> 2] = $0_1;
    HEAP32[$0_1 + 20 >> 2] = 30;
    $132(1049092, $0_1 + 16 | 0, 1060328);
    wasm2js_trap();
   }
   $117($7_1, $3_1);
   wasm2js_trap();
  }
  HEAP32[$0_1 + 8 >> 2] = HEAP32[$5_1 + 8 >> 2];
  $1_1 = HEAP32[$5_1 + 4 >> 2];
  HEAP32[$0_1 >> 2] = HEAP32[$5_1 >> 2];
  HEAP32[$0_1 + 4 >> 2] = $1_1;
  global$0 = $5_1 + 16 | 0;
 }
 
 function $122($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  return FUNCTION_TABLE[HEAP32[HEAP32[$1_1 + 4 >> 2] + 12 >> 2]](HEAP32[$1_1 >> 2], 1060344, 5) | 0;
 }
 
 function $123($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0;
  $5_1 = HEAP32[$0_1 + 8 >> 2];
  $3_1 = 1;
  block : {
   if ($1_1 >>> 0 < 128) {
    break block
   }
   $3_1 = 2;
   if ($1_1 >>> 0 < 2048) {
    break block
   }
   $3_1 = $1_1 >>> 0 < 65536 ? 3 : 4;
  }
  if ($3_1 >>> 0 > HEAP32[$0_1 >> 2] - $5_1 >>> 0) {
   $116($0_1, $5_1, $3_1)
  }
  $2_1 = HEAP32[$0_1 + 4 >> 2] + $5_1 | 0;
  block1 : {
   if ($1_1 >>> 0 >= 128) {
    $6_1 = $1_1 & 63 | -128;
    $4_1 = $1_1 >>> 6 | 0;
    if ($1_1 >>> 0 < 2048) {
     HEAP8[$2_1 + 1 | 0] = $6_1;
     HEAP8[$2_1 | 0] = $4_1 | 192;
     break block1;
    }
    $7_1 = $1_1 >>> 12 | 0;
    $4_1 = $4_1 & 63 | -128;
    if ($1_1 >>> 0 <= 65535) {
     HEAP8[$2_1 + 2 | 0] = $6_1;
     HEAP8[$2_1 + 1 | 0] = $4_1;
     HEAP8[$2_1 | 0] = $7_1 | 224;
     break block1;
    }
    HEAP8[$2_1 + 3 | 0] = $6_1;
    HEAP8[$2_1 + 2 | 0] = $4_1;
    HEAP8[$2_1 + 1 | 0] = $7_1 & 63 | -128;
    HEAP8[$2_1 | 0] = $1_1 >>> 18 | -16;
    break block1;
   }
   HEAP8[$2_1 | 0] = $1_1;
  }
  HEAP32[$0_1 + 8 >> 2] = $5_1 + $3_1;
  return 0;
 }
 
 function $124($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  var $3_1 = 0;
  $3_1 = HEAP32[$0_1 + 8 >> 2];
  block1 : {
   block : {
    if (HEAP32[$0_1 >> 2] - $3_1 >>> 0 < $2_1 >>> 0) {
     $116($0_1, $3_1, $2_1);
     $3_1 = HEAP32[$0_1 + 8 >> 2];
     break block;
    }
    if (!$2_1) {
     break block1
    }
   }
   if (!$2_1) {
    break block1
   }
   $159(HEAP32[$0_1 + 4 >> 2] + $3_1 | 0, $1_1, $2_1);
  }
  HEAP32[$0_1 + 8 >> 2] = $2_1 + $3_1;
  return 0;
 }
 
 function $125($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  return $133($0_1, 1060200, $1_1, $2_1) | 0;
 }
 
 function $126($0_1, $1_1, $2_1, $3_1, $4_1, $5_1, $6_1) {
  var $7_1 = 0;
  $7_1 = global$0 + -64 | 0;
  global$0 = $7_1;
  HEAP32[$7_1 + 4 >> 2] = $1_1;
  HEAP32[$7_1 >> 2] = $0_1;
  HEAP32[$7_1 + 12 >> 2] = $3_1;
  HEAP32[$7_1 + 8 >> 2] = $2_1;
  HEAP32[$7_1 + 20 >> 2] = HEAP32[265912];
  HEAP32[$7_1 + 16 >> 2] = HEAP32[265909];
  if ($4_1) {
   HEAP32[$7_1 + 28 >> 2] = $5_1;
   HEAP32[$7_1 + 24 >> 2] = $4_1;
   HEAP32[$7_1 + 56 >> 2] = $7_1 + 8;
   HEAP32[$7_1 + 60 >> 2] = 28;
   HEAP32[$7_1 + 48 >> 2] = $7_1;
   HEAP32[$7_1 + 52 >> 2] = 28;
   HEAP32[$7_1 + 40 >> 2] = $7_1 + 24;
   HEAP32[$7_1 + 44 >> 2] = 29;
   HEAP32[$7_1 + 32 >> 2] = $7_1 + 16;
   HEAP32[$7_1 + 36 >> 2] = 30;
   $132(1049015, $7_1 + 32 | 0, $6_1);
   wasm2js_trap();
  }
  HEAP32[$7_1 + 48 >> 2] = $7_1 + 8;
  HEAP32[$7_1 + 52 >> 2] = 28;
  HEAP32[$7_1 + 40 >> 2] = $7_1;
  HEAP32[$7_1 + 44 >> 2] = 28;
  HEAP32[$7_1 + 32 >> 2] = $7_1 + 16;
  HEAP32[$7_1 + 36 >> 2] = 30;
  $132(1048960, $7_1 + 32 | 0, $6_1);
  wasm2js_trap();
 }
 
 function $127($0_1, $1_1, $2_1) {
  $132($0_1, $1_1 << 1 | 1, $2_1);
  wasm2js_trap();
 }
 
 function $128($0_1, $1_1, $2_1, $3_1, $4_1, $5_1) {
  var $6_1 = 0;
  block : {
   if ($2_1) {
    if (HEAPU8[$1_1 | 0] <= 48) {
     break block
    }
    HEAP16[$5_1 >> 1] = 2;
    block3 : {
     block4 : {
      block1 : {
       block2 : {
        $6_1 = $3_1 << 16 >> 16;
        if (($6_1 | 0) > 0) {
         HEAP32[$5_1 + 4 >> 2] = $1_1;
         $3_1 = $3_1 & 65535;
         if ($3_1 >>> 0 < $2_1 >>> 0) {
          break block1
         }
         HEAP16[$5_1 + 12 >> 1] = 0;
         HEAP32[$5_1 + 8 >> 2] = $2_1;
         HEAP32[$5_1 + 16 >> 2] = $3_1 - $2_1;
         if ($4_1) {
          break block2
         }
         $1_1 = 2;
         break block3;
        }
        HEAP32[$5_1 + 32 >> 2] = $2_1;
        HEAP32[$5_1 + 28 >> 2] = $1_1;
        HEAP16[$5_1 + 24 >> 1] = 2;
        HEAP16[$5_1 + 12 >> 1] = 0;
        HEAP32[$5_1 + 8 >> 2] = 2;
        HEAP32[$5_1 + 4 >> 2] = 1060472;
        $3_1 = 0 - $6_1 | 0;
        HEAP32[$5_1 + 16 >> 2] = $3_1;
        $1_1 = 3;
        if ($2_1 >>> 0 >= $4_1 >>> 0) {
         break block3
        }
        $2_1 = $4_1 - $2_1 | 0;
        if ($2_1 >>> 0 <= $3_1 >>> 0) {
         break block3
        }
        $4_1 = $2_1 + $6_1 | 0;
        break block4;
       }
       HEAP32[$5_1 + 32 >> 2] = 1;
       HEAP32[$5_1 + 28 >> 2] = 1060971;
       HEAP16[$5_1 + 24 >> 1] = 2;
       break block4;
      }
      HEAP16[$5_1 + 24 >> 1] = 2;
      HEAP32[$5_1 + 20 >> 2] = 1;
      HEAP32[$5_1 + 16 >> 2] = 1060971;
      HEAP16[$5_1 + 12 >> 1] = 2;
      HEAP32[$5_1 + 8 >> 2] = $3_1;
      $2_1 = $2_1 - $3_1 | 0;
      HEAP32[$5_1 + 32 >> 2] = $2_1;
      HEAP32[$5_1 + 28 >> 2] = $1_1 + $3_1;
      if ($2_1 >>> 0 >= $4_1 >>> 0) {
       $1_1 = 3;
       break block3;
      }
      $4_1 = $4_1 - $2_1 | 0;
     }
     HEAP32[$5_1 + 40 >> 2] = $4_1;
     HEAP16[$5_1 + 36 >> 1] = 0;
     $1_1 = 4;
    }
    HEAP32[$0_1 + 4 >> 2] = $1_1;
    HEAP32[$0_1 >> 2] = $5_1;
    return;
   }
   $127(1061054, 33, 1061088);
   wasm2js_trap();
  }
  $127(1061104, 31, 1061136);
  wasm2js_trap();
 }
 
 function $129($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0;
  $3_1 = global$0 - 16 | 0;
  global$0 = $3_1;
  $4_1 = HEAPU16[$0_1 + 12 >> 1];
  block : {
   if (!$4_1) {
    $1_1 = $141(HEAP32[$0_1 >> 2], HEAP32[$0_1 + 4 >> 2], $1_1);
    break block;
   }
   $5_1 = HEAP32[$1_1 + 12 >> 2];
   HEAP32[$3_1 + 8 >> 2] = 0 | HEAP32[$1_1 + 8 >> 2];
   HEAP32[$3_1 + 12 >> 2] = $5_1;
   $2_1 = HEAP32[$1_1 >> 2];
   $1_1 = HEAP32[$1_1 + 4 >> 2];
   HEAP32[$3_1 >> 2] = $2_1;
   HEAP32[$3_1 + 4 >> 2] = $1_1;
   block2 : {
    $10_1 = HEAP32[$0_1 + 12 >> 2];
    $9_1 = HEAP32[$0_1 + 8 >> 2];
    $5_1 = $9_1;
    $2_1 = HEAP32[$3_1 + 4 >> 2];
    block1 : {
     if (!($5_1 & 16777216)) {
      break block1
     }
     $1_1 = HEAP32[$3_1 + 4 >> 2];
     if (FUNCTION_TABLE[HEAP32[HEAP32[$0_1 + 4 >> 2] + 12 >> 2]](HEAP32[$0_1 >> 2], HEAP32[$3_1 >> 2], $1_1) | 0) {
      break block2
     }
     $5_1 = $5_1 & -1612709888 | 536870960;
     HEAP32[$0_1 + 8 >> 2] = $5_1;
     HEAP32[$3_1 >> 2] = 1;
     HEAP32[$3_1 + 4 >> 2] = 0;
     $1_1 = $4_1 - ($1_1 & 65535) | 0;
     $4_1 = $1_1 >>> 0 <= $4_1 >>> 0 ? $1_1 : 0;
     $2_1 = 0;
    }
    $7_1 = HEAP32[$3_1 + 12 >> 2];
    if ($7_1) {
     $1_1 = HEAP32[$3_1 + 8 >> 2];
     while (1) {
      block6 : {
       block7 : {
        block4 : {
         switch (HEAPU16[$1_1 >> 1] - 1 | 0) {
         default:
          $8_1 = HEAP32[$1_1 + 4 >> 2];
          break block6;
         case 0:
          $6_1 = HEAPU16[$1_1 + 2 >> 1];
          if ($6_1) {
           break block7
          }
          $8_1 = 1;
          break block6;
         case 1:
          break block4;
         };
        }
        $8_1 = HEAP32[$1_1 + 8 >> 2];
        break block6;
       }
       $8_1 = (($6_1 + 393206 & $6_1 + 524188 ^ $6_1 + 916504 & $6_1 + 514288) >>> 17 | 0) + 1 | 0;
      }
      $6_1 = $8_1 + $2_1 | 0;
      $2_1 = $2_1 >>> 0 > $6_1 >>> 0 ? -1 : $6_1;
      $1_1 = $1_1 + 12 | 0;
      $7_1 = $7_1 - 1 | 0;
      if ($7_1) {
       continue
      }
      break;
     };
    }
    if (($4_1 & 65535) >>> 0 <= $2_1 >>> 0) {
     $1_1 = $141(HEAP32[$0_1 >> 2], HEAP32[$0_1 + 4 >> 2], $3_1);
     HEAP32[$0_1 + 8 >> 2] = $9_1;
     HEAP32[$0_1 + 12 >> 2] = $10_1;
     break block;
    }
    $2_1 = $4_1 - $2_1 | 0;
    $1_1 = 0;
    $4_1 = 0;
    block10 : {
     block9 : {
      switch (($5_1 >>> 29 & 3) - 1 | 0) {
      case 0:
      case 2:
       $4_1 = $2_1;
       break block10;
      case 1:
       break block9;
      default:
       break block10;
      };
     }
     $4_1 = ($2_1 & 65534) >>> 1 | 0;
    }
    $8_1 = $5_1 & 2097151;
    $6_1 = HEAP32[$0_1 + 4 >> 2];
    $7_1 = HEAP32[$0_1 >> 2];
    while (1) {
     if (($1_1 & 65535) >>> 0 < ($4_1 & 65535) >>> 0) {
      $1_1 = $1_1 + 1 | 0;
      if (!(FUNCTION_TABLE[HEAP32[$6_1 + 16 >> 2]]($7_1, $8_1) | 0)) {
       continue
      }
      break block2;
     }
     break;
    };
    if ($141($7_1, $6_1, $3_1)) {
     break block2
    }
    $5_1 = 0;
    $4_1 = $2_1 - $4_1 & 65535;
    while (1) {
     block11 : {
      $2_1 = $5_1 & 65535;
      $1_1 = $2_1 >>> 0 < $4_1 >>> 0;
      if ($2_1 >>> 0 >= $4_1 >>> 0) {
       break block11
      }
      $5_1 = $5_1 + 1 | 0;
      if (!(FUNCTION_TABLE[HEAP32[$6_1 + 16 >> 2]]($7_1, $8_1) | 0)) {
       continue
      }
     }
     break;
    };
    HEAP32[$0_1 + 8 >> 2] = $9_1;
    HEAP32[$0_1 + 12 >> 2] = $10_1;
    break block;
   }
   $1_1 = 1;
  }
  global$0 = $3_1 + 16 | 0;
  return $1_1;
 }
 
 function $130($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0, $14_1 = 0, $15_1 = 0, $16_1 = 0, $17_1 = 0, $18_1 = 0, $19_1 = 0, $20_1 = 0, $21_1 = 0, $22_1 = 0, $23_1 = 0, $24_1 = 0, $25_1 = 0, $26_1 = 0, $27_1 = 0, $28_1 = 0, $29_1 = 0, $30_1 = 0, $31_1 = 0, $32_1 = 0, $33_1 = 0, $34_1 = 0, $35_1 = 0, $36_1 = 0, $37_1 = 0, $38_1 = 0, $39_1 = 0, $40_1 = 0;
  $15_1 = global$0 - 80 | 0;
  global$0 = $15_1;
  $4_1 = HEAP32[$1_1 + 4 >> 2];
  $6_1 = $4_1;
  block5 : {
   block8 : {
    block6 : {
     block7 : {
      block4 : {
       block3 : {
        block2 : {
         block1 : {
          block : {
           $5_1 = HEAP32[$1_1 >> 2];
           if ($4_1 | $5_1) {
            $4_1 = HEAP32[$1_1 + 12 >> 2];
            $10_1 = $4_1;
            $7_1 = HEAP32[$1_1 + 8 >> 2];
            if (!($4_1 | $7_1)) {
             break block
            }
            $9_1 = HEAP32[$1_1 + 16 >> 2];
            $4_1 = HEAP32[$1_1 + 20 >> 2];
            $13_1 = $4_1;
            if (!($4_1 | $9_1)) {
             break block1
            }
            $3_1 = $6_1 + $4_1 | 0;
            $4_1 = $5_1 + $9_1 | 0;
            $3_1 = $4_1 >>> 0 < $5_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
            $12_1 = $4_1;
            $4_1 = $3_1;
            if (($13_1 | 0) == ($3_1 | 0) & $9_1 >>> 0 > $12_1 >>> 0 | $3_1 >>> 0 < $13_1 >>> 0) {
             break block2
            }
            if (($6_1 | 0) == ($10_1 | 0) & $5_1 >>> 0 < $7_1 >>> 0 | $6_1 >>> 0 < $10_1 >>> 0) {
             break block3
            }
            if (($3_1 | 0) == 536870912 | $3_1 >>> 0 > 536870912) {
             break block4
            }
            $13_1 = HEAPU16[$1_1 + 24 >> 1];
            HEAP16[$15_1 + 64 >> 1] = $13_1;
            $9_1 = $5_1 - $7_1 | 0;
            $1_1 = $6_1 - (($5_1 >>> 0 < $7_1 >>> 0) + $10_1 | 0) | 0;
            $17_1 = $1_1;
            HEAP32[$15_1 + 56 >> 2] = $9_1;
            HEAP32[$15_1 + 60 >> 2] = $1_1;
            $14_1 = $9_1;
            $3_1 = Math_clz32($3_1);
            $10_1 = ($3_1 | 0) == 32 ? Math_clz32($12_1) + 32 | 0 : $3_1;
            $3_1 = $10_1;
            $7_1 = $3_1 & 31;
            if (($3_1 & 63) >>> 0 >= 32) {
             $3_1 = $9_1 << $7_1;
             $14_1 = 0;
            } else {
             $3_1 = (1 << $7_1) - 1 & $14_1 >>> 32 - $7_1 | $1_1 << $7_1;
             $14_1 = $14_1 << $7_1;
            }
            $7_1 = $3_1;
            $8_1 = $14_1;
            $1_1 = $10_1 & 31;
            if (($10_1 & 63) >>> 0 >= 32) {
             $3_1 = 0;
             $1_1 = $7_1 >>> $1_1 | 0;
            } else {
             $3_1 = $7_1 >>> $1_1 | 0;
             $1_1 = ((1 << $1_1) - 1 & $7_1) << 32 - $1_1 | $8_1 >>> $1_1;
            }
            HEAP32[$15_1 + 72 >> 2] = $1_1;
            HEAP32[$15_1 + 76 >> 2] = $3_1;
            if (($1_1 | 0) != ($9_1 | 0) | ($3_1 | 0) != ($17_1 | 0)) {
             break block5
            }
            HEAP16[$15_1 + 64 >> 1] = $13_1;
            HEAP32[$15_1 + 56 >> 2] = $5_1;
            HEAP32[$15_1 + 60 >> 2] = $6_1;
            $9_1 = $5_1;
            $1_1 = $10_1 & 31;
            if (($10_1 & 63) >>> 0 >= 32) {
             $3_1 = $5_1 << $1_1;
             $17_1 = 0;
            } else {
             $3_1 = (1 << $1_1) - 1 & $9_1 >>> 32 - $1_1 | $6_1 << $1_1;
             $17_1 = $9_1 << $1_1;
            }
            $9_1 = $3_1;
            $8_1 = $17_1;
            $1_1 = $10_1 & 31;
            if (($10_1 & 63) >>> 0 >= 32) {
             $3_1 = 0;
             $1_1 = $9_1 >>> $1_1 | 0;
            } else {
             $3_1 = $9_1 >>> $1_1 | 0;
             $1_1 = ((1 << $1_1) - 1 & $9_1) << 32 - $1_1 | $8_1 >>> $1_1;
            }
            HEAP32[$15_1 + 72 >> 2] = $1_1;
            HEAP32[$15_1 + 76 >> 2] = $3_1;
            if (($1_1 | 0) != ($5_1 | 0) | ($3_1 | 0) != ($6_1 | 0)) {
             break block5
            }
            $26_1 = $13_1 - $10_1 | 0;
            $1_1 = (Math_imul(-96 - $26_1 << 16 >> 16, 80) + 86960 | 0) / 2126 | 0;
            if ($1_1 >>> 0 > 80) {
             break block6
            }
            $13_1 = $1_1 << 4;
            $5_1 = $13_1;
            $1_1 = HEAP32[$5_1 + 1061208 >> 2];
            $5_1 = HEAP32[$5_1 + 1061212 >> 2];
            $8_1 = $5_1;
            $11_1 = $15_1 + 32 | 0;
            $8_1 = $5_1;
            $6_1 = $12_1;
            $5_1 = $10_1 & 31;
            if (($10_1 & 63) >>> 0 >= 32) {
             $3_1 = $6_1 << $5_1;
             $4_1 = 0;
            } else {
             $3_1 = (1 << $5_1) - 1 & $6_1 >>> 32 - $5_1 | $4_1 << $5_1;
             $4_1 = $6_1 << $5_1;
            }
            $155($11_1, $1_1, $8_1, $4_1, $3_1);
            $155($15_1 + 16 | 0, $1_1, $8_1, $14_1, $7_1);
            $155($15_1, $1_1, $8_1, $17_1, $9_1);
            $1_1 = 0 - ($26_1 + HEAPU16[$13_1 + 1061216 >> 1] | 0) | 0;
            $4_1 = $1_1 & 31;
            if (($1_1 & 63) >>> 0 >= 32) {
             $3_1 = 1 << $4_1;
             $5_1 = 0;
            } else {
             $5_1 = 1 << $4_1;
             $3_1 = $5_1 - 1 & 1 >>> 32 - $4_1;
            }
            $11_1 = $5_1;
            $19_1 = $11_1 - 1 | 0;
            $16_1 = $3_1;
            $32_1 = $3_1 - !$11_1 | 0;
            $3_1 = HEAP32[$15_1 + 20 >> 2] >> 31;
            $27_1 = $3_1;
            $27_1 = $3_1;
            $33_1 = HEAP32[$15_1 + 4 >> 2] >>> 31 | 0;
            $24_1 = HEAP32[$15_1 + 8 >> 2];
            $36_1 = HEAP32[$15_1 + 12 >> 2];
            $5_1 = HEAPU16[$13_1 + 1061218 >> 1];
            $14_1 = $1_1 & 63;
            $25_1 = HEAP32[$15_1 + 24 >> 2];
            $37_1 = HEAP32[$15_1 + 28 >> 2];
            $4_1 = HEAP32[$15_1 + 44 >> 2];
            $40_1 = $4_1;
            $34_1 = HEAP32[$15_1 + 40 >> 2];
            $35_1 = HEAP32[$15_1 + 36 >> 2] >>> 31 | 0;
            $6_1 = $35_1;
            $20_1 = $34_1 + $6_1 | 0;
            $3_1 = 0 + $4_1 | 0;
            $3_1 = $6_1 >>> 0 > $20_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
            $17_1 = $3_1;
            $12_1 = $20_1 + 1 | 0;
            $3_1 = $12_1 ? $3_1 : $3_1 + 1 | 0;
            $21_1 = $3_1;
            $6_1 = $12_1;
            $4_1 = $1_1 & 31;
            if (($1_1 & 63) >>> 0 >= 32) {
             $8_1 = $3_1 >>> $4_1 | 0
            } else {
             $8_1 = ((1 << $4_1) - 1 & $3_1) << 32 - $4_1 | $6_1 >>> $4_1
            }
            if ($8_1 >>> 0 >= 1e4) {
             if ($8_1 >>> 0 < 1e6) {
              break block7
             }
             if ($8_1 >>> 0 >= 1e8) {
              $1_1 = $8_1 >>> 0 < 1e9;
              $22_1 = $1_1 ? 8 : 9;
              $18_1 = $1_1 ? 1e8 : 1e9;
              break block8;
             }
             $1_1 = $8_1 >>> 0 < 1e7;
             $22_1 = $1_1 ? 6 : 7;
             $18_1 = $1_1 ? 1e6 : 1e7;
             break block8;
            }
            if ($8_1 >>> 0 >= 100) {
             $1_1 = $8_1 >>> 0 < 1e3;
             $22_1 = $1_1 ? 2 : 3;
             $18_1 = $1_1 ? 100 : 1e3;
             break block8;
            }
            $22_1 = $8_1 >>> 0 > 9;
            $18_1 = $22_1 ? 10 : 1;
            break block8;
           }
           $127(1062504, 28, 1062680);
           wasm2js_trap();
          }
          $127(1062696, 29, 1062728);
          wasm2js_trap();
         }
         $127(1062744, 28, 1062772);
         wasm2js_trap();
        }
        $127(1062988, 54, 1063044);
        wasm2js_trap();
       }
       $127(1062916, 55, 1062972);
       wasm2js_trap();
      }
      $127(1062804, 45, 1062852);
      wasm2js_trap();
     }
     $1_1 = $8_1 >>> 0 < 1e5;
     $22_1 = $1_1 ? 4 : 5;
     $18_1 = $1_1 ? 1e4 : 1e5;
     break block8;
    }
    $135($1_1, 81, 1062616);
    wasm2js_trap();
   }
   $7_1 = $12_1 & $19_1;
   $10_1 = $21_1 & $32_1;
   $3_1 = $36_1;
   $23_1 = $24_1 + $33_1 | 0;
   $30_1 = $23_1 >>> 0 < $24_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
   $38_1 = ($22_1 - $5_1 | 0) + 1 | 0;
   $3_1 = $21_1 + ($27_1 - (($25_1 >>> 0 > $27_1 >>> 0) + $37_1 | 0) | 0) | 0;
   $1_1 = $12_1 + ($27_1 - $25_1 | 0) | 0;
   $3_1 = $1_1 >>> 0 < $12_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
   $13_1 = $1_1 + 1 | 0;
   $3_1 = $13_1 ? $3_1 : $3_1 + 1 | 0;
   $6_1 = $13_1 & $19_1;
   $26_1 = $3_1;
   $9_1 = $32_1 & $3_1;
   $1_1 = 0;
   block20 : {
    block21 : {
     block15 : {
      block12 : {
       block18 : {
        block16 : {
         block11 : {
          block9 : {
           block10 : {
            block13 : {
             while (1) {
              if (($1_1 | 0) == 17) {
               break block9
              }
              $39_1 = $1_1 + $2_1 | 0;
              $4_1 = ($8_1 >>> 0) / ($18_1 >>> 0) | 0;
              $31_1 = $4_1 + 48 | 0;
              HEAP8[$39_1 | 0] = $31_1;
              $8_1 = $8_1 - Math_imul($4_1, $18_1) | 0;
              $4_1 = $14_1 & 31;
              if (($14_1 & 63) >>> 0 >= 32) {
               $3_1 = $8_1 << $4_1;
               $29_1 = 0;
              } else {
               $3_1 = (1 << $4_1) - 1 & $8_1 >>> 32 - $4_1;
               $29_1 = $8_1 << $4_1;
              }
              $4_1 = $7_1 + $29_1 | 0;
              $28_1 = $3_1;
              $3_1 = $10_1 + $3_1 | 0;
              $5_1 = $4_1 >>> 0 < $7_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
              if (($5_1 | 0) == ($26_1 | 0) & $4_1 >>> 0 < $13_1 >>> 0 | $5_1 >>> 0 < $26_1 >>> 0) {
               break block10
              }
              if (($1_1 | 0) == ($22_1 | 0)) {
               $1_1 = $1_1 + 1 | 0;
               $4_1 = 1;
               $5_1 = 0;
               while (1) {
                $25_1 = $6_1;
                $20_1 = $9_1;
                $26_1 = $4_1;
                $24_1 = $5_1;
                if ($1_1 >>> 0 >= 17) {
                 break block11
                }
                $4_1 = __wasm_i64_mul($7_1, $10_1, 10, 0);
                $7_1 = i64toi32_i32$HIGH_BITS;
                $5_1 = $7_1;
                $3_1 = $4_1;
                $6_1 = $3_1;
                $4_1 = $14_1 & 31;
                $8_1 = $1_1 + $2_1 | 0;
                if (($14_1 & 63) >>> 0 >= 32) {
                 $4_1 = $5_1 >>> $4_1 | 0
                } else {
                 $4_1 = ((1 << $4_1) - 1 & $5_1) << 32 - $4_1 | $6_1 >>> $4_1
                }
                $18_1 = $4_1 + 48 | 0;
                HEAP8[$8_1 | 0] = $18_1;
                $1_1 = $1_1 + 1 | 0;
                $4_1 = __wasm_i64_mul($26_1, $24_1, 10, 0);
                $5_1 = i64toi32_i32$HIGH_BITS;
                $6_1 = __wasm_i64_mul($25_1, $20_1, 10, 0);
                $9_1 = i64toi32_i32$HIGH_BITS;
                $10_1 = $7_1 & $32_1;
                $7_1 = $3_1 & $19_1;
                if (($9_1 | 0) == ($10_1 | 0) & $7_1 >>> 0 >= $6_1 >>> 0 | $9_1 >>> 0 < $10_1 >>> 0) {
                 continue
                }
                break;
               };
               $28_1 = $9_1 - (($6_1 >>> 0 < $7_1 >>> 0) + $10_1 | 0) | 0;
               $13_1 = $28_1;
               $19_1 = $6_1 - $7_1 | 0;
               $8_1 = ($16_1 | 0) == ($13_1 | 0) & $11_1 >>> 0 > $19_1 >>> 0 | $13_1 >>> 0 < $16_1 >>> 0;
               $12_1 = __wasm_i64_mul($4_1, $5_1, $12_1 - $23_1 | 0, $21_1 - (($12_1 >>> 0 < $23_1 >>> 0) + $30_1 | 0) | 0);
               $23_1 = i64toi32_i32$HIGH_BITS;
               $3_1 = $5_1 + $23_1 | 0;
               $13_1 = $4_1 + $12_1 | 0;
               $14_1 = $13_1 >>> 0 < $4_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
               $17_1 = $12_1 - $4_1 | 0;
               $21_1 = $23_1 - (($4_1 >>> 0 > $12_1 >>> 0) + $5_1 | 0) | 0;
               $4_1 = $21_1;
               if (($4_1 | 0) == ($10_1 | 0) & $7_1 >>> 0 >= $17_1 >>> 0 | $4_1 >>> 0 < $10_1 >>> 0) {
                break block12
               }
               if (($16_1 | 0) == ($28_1 | 0) & $11_1 >>> 0 <= $19_1 >>> 0 | $16_1 >>> 0 < $28_1 >>> 0) {
                break block13
               }
               break block12;
              }
              $1_1 = $1_1 + 1 | 0;
              $4_1 = $18_1 >>> 0 < 10;
              $18_1 = ($18_1 >>> 0) / 10 | 0;
              if (!$4_1) {
               continue
              }
              break;
             };
             $146(1062868);
             wasm2js_trap();
            }
            $30_1 = ($1_1 + $2_1 | 0) - 1 | 0;
            $23_1 = $11_1 - $17_1 | 0;
            $28_1 = $16_1 - (($11_1 >>> 0 < $17_1 >>> 0) + $21_1 | 0) | 0;
            $12_1 = 0 - $7_1 | 0;
            $19_1 = 0 - ((($7_1 | 0) != 0) + $10_1 | 0) | 0;
            $5_1 = __wasm_i64_mul($25_1, $20_1, 10, 0);
            $25_1 = $5_1 - $11_1 | 0;
            $27_1 = i64toi32_i32$HIGH_BITS - (($5_1 >>> 0 < $11_1 >>> 0) + $16_1 | 0) | 0;
            while (1) {
             $3_1 = $10_1 + $16_1 | 0;
             block14 : {
              $4_1 = $7_1 + $11_1 | 0;
              $5_1 = $4_1 >>> 0 < $11_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
              if (($21_1 | 0) == ($5_1 | 0) & $4_1 >>> 0 < $17_1 >>> 0 | $5_1 >>> 0 < $21_1 >>> 0) {
               break block14
              }
              $3_1 = $19_1 + $21_1 | 0;
              $8_1 = $12_1 + $17_1 | 0;
              $3_1 = $8_1 >>> 0 < $12_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
              $20_1 = $8_1;
              $8_1 = $3_1;
              $3_1 = $10_1 + $28_1 | 0;
              $22_1 = $7_1 + $23_1 | 0;
              $3_1 = $22_1 >>> 0 < $23_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
              if (($3_1 | 0) == ($8_1 | 0) & $20_1 >>> 0 >= $22_1 >>> 0 | $3_1 >>> 0 < $8_1 >>> 0) {
               break block14
              }
              $8_1 = 0;
              break block12;
             }
             $18_1 = $18_1 - 1 | 0;
             HEAP8[$30_1 | 0] = $18_1;
             $3_1 = $19_1 + $27_1 | 0;
             $20_1 = $12_1 + $25_1 | 0;
             $3_1 = $20_1 >>> 0 < $12_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
             $8_1 = ($16_1 | 0) == ($3_1 | 0) & $11_1 >>> 0 > $20_1 >>> 0 | $3_1 >>> 0 < $16_1 >>> 0;
             if (($5_1 | 0) == ($21_1 | 0) & $4_1 >>> 0 >= $17_1 >>> 0 | $5_1 >>> 0 > $21_1 >>> 0) {
              break block15
             }
             $7_1 = $12_1;
             $12_1 = $7_1 - $11_1 | 0;
             $19_1 = $19_1 - (($7_1 >>> 0 < $11_1 >>> 0) + $16_1 | 0) | 0;
             $7_1 = $4_1;
             $10_1 = $5_1;
             if (($3_1 | 0) == ($16_1 | 0) & $11_1 >>> 0 <= $20_1 >>> 0 | $3_1 >>> 0 > $16_1 >>> 0) {
              continue
             }
             break;
            };
            break block15;
           }
           $6_1 = $26_1 - (($4_1 >>> 0 > $13_1 >>> 0) + $5_1 | 0) | 0;
           $19_1 = $6_1;
           $9_1 = $13_1 - $4_1 | 0;
           $8_1 = $14_1 & 31;
           if (($14_1 & 63) >>> 0 >= 32) {
            $3_1 = $18_1 << $8_1;
            $11_1 = 0;
           } else {
            $3_1 = (1 << $8_1) - 1 & $18_1 >>> 32 - $8_1;
            $11_1 = $18_1 << $8_1;
           }
           $16_1 = $3_1;
           $18_1 = ($3_1 | 0) == ($6_1 | 0) & $9_1 >>> 0 < $11_1 >>> 0 | $3_1 >>> 0 > $6_1 >>> 0;
           $3_1 = $21_1 - (($12_1 >>> 0 < $23_1 >>> 0) + $30_1 | 0) | 0;
           $6_1 = $12_1 - $23_1 | 0;
           $12_1 = $6_1 + 1 | 0;
           $14_1 = $12_1 ? $3_1 : $3_1 + 1 | 0;
           $22_1 = $3_1 - !$6_1 | 0;
           $3_1 = $22_1;
           $21_1 = $6_1 - 1 | 0;
           if (($3_1 | 0) == ($5_1 | 0) & $21_1 >>> 0 <= $4_1 >>> 0 | $3_1 >>> 0 < $5_1 >>> 0) {
            break block16
           }
           if (($16_1 | 0) == ($19_1 | 0) & $9_1 >>> 0 < $11_1 >>> 0 | $16_1 >>> 0 > $19_1 >>> 0) {
            break block16
           }
           $6_1 = $20_1 - $23_1 | 0;
           $8_1 = $17_1 - (($20_1 >>> 0 < $23_1 >>> 0) + $30_1 | 0) | 0;
           $3_1 = $10_1 + $28_1 | 0;
           $9_1 = $7_1 + $29_1 | 0;
           $3_1 = $9_1 >>> 0 < $29_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
           $23_1 = $6_1 - $9_1 | 0;
           $30_1 = $8_1 - (($6_1 >>> 0 < $9_1 >>> 0) + $3_1 | 0) | 0;
           $3_1 = $17_1 + $27_1 | 0;
           $6_1 = $20_1 + $27_1 | 0;
           $3_1 = $6_1 >>> 0 < $27_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
           $9_1 = $6_1 - $25_1 | 0;
           $17_1 = $3_1 - (($6_1 >>> 0 < $25_1 >>> 0) + $37_1 | 0) | 0;
           $3_1 = $10_1 + $16_1 | 0;
           $6_1 = $7_1 + $11_1 | 0;
           $7_1 = $6_1 >>> 0 < $11_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
           $3_1 = $28_1 + $7_1 | 0;
           $10_1 = $6_1 + $29_1 | 0;
           $3_1 = $17_1 - (($10_1 >>> 0 < $29_1 >>> 0 ? $3_1 + 1 | 0 : $3_1) + ($9_1 >>> 0 < $10_1 >>> 0) | 0) | 0;
           $25_1 = ($9_1 - $10_1 | 0) + 2 | 0;
           $19_1 = $25_1 >>> 0 < 2 ? $3_1 + 1 | 0 : $3_1;
           $3_1 = $7_1;
           $6_1 = $6_1 + $33_1 | 0;
           $3_1 = $36_1 + ($6_1 >>> 0 < $33_1 >>> 0 ? $3_1 + 1 | 0 : $3_1) | 0;
           $6_1 = $6_1 + $24_1 | 0;
           $3_1 = $6_1 >>> 0 < $24_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
           $7_1 = $6_1 - $35_1 | 0;
           $9_1 = $7_1 - $34_1 | 0;
           $3_1 = $28_1 + ($3_1 - ($6_1 >>> 0 < $35_1 >>> 0) - (($7_1 >>> 0 < $34_1 >>> 0) + $40_1) | 0) | 0;
           $17_1 = $9_1 + $29_1 | 0;
           $8_1 = $17_1 >>> 0 < $29_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
           $7_1 = 0;
           $10_1 = 0;
           while (1) {
            $3_1 = $5_1 + $16_1 | 0;
            block17 : {
             $6_1 = $4_1 + $11_1 | 0;
             $9_1 = $6_1 >>> 0 < $11_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
             if (($22_1 | 0) == ($9_1 | 0) & $6_1 >>> 0 < $21_1 >>> 0 | $9_1 >>> 0 < $22_1 >>> 0) {
              break block17
             }
             $3_1 = $10_1 + $30_1 | 0;
             $18_1 = $7_1 + $23_1 | 0;
             $3_1 = $18_1 >>> 0 < $23_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
             if (($8_1 | 0) == ($3_1 | 0) & $17_1 >>> 0 <= $18_1 >>> 0 | $3_1 >>> 0 > $8_1 >>> 0) {
              break block17
             }
             $18_1 = 0;
             break block16;
            }
            $31_1 = $31_1 - 1 | 0;
            HEAP8[$39_1 | 0] = $31_1;
            $3_1 = $10_1 + $19_1 | 0;
            $4_1 = $7_1 + $25_1 | 0;
            $24_1 = $4_1 >>> 0 < $25_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
            $20_1 = $4_1;
            $18_1 = ($16_1 | 0) == ($24_1 | 0) & $11_1 >>> 0 > $4_1 >>> 0 | $16_1 >>> 0 > $24_1 >>> 0;
            if (($9_1 | 0) == ($22_1 | 0) & $6_1 >>> 0 >= $21_1 >>> 0 | $9_1 >>> 0 > $22_1 >>> 0) {
             break block18
            }
            $3_1 = $8_1 + $16_1 | 0;
            $4_1 = $17_1;
            $17_1 = $11_1 + $17_1 | 0;
            $8_1 = $4_1 >>> 0 > $17_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
            $4_1 = $7_1;
            $7_1 = $4_1 - $11_1 | 0;
            $10_1 = $10_1 - (($4_1 >>> 0 < $11_1 >>> 0) + $16_1 | 0) | 0;
            $4_1 = $6_1;
            $5_1 = $9_1;
            if (($16_1 | 0) == ($24_1 | 0) & $11_1 >>> 0 <= $20_1 >>> 0 | $16_1 >>> 0 < $24_1 >>> 0) {
             continue
            }
            break;
           };
           break block18;
          }
          $135(17, 17, 1062884);
          wasm2js_trap();
         }
         $135($1_1, 17, 1062900);
         wasm2js_trap();
        }
        $6_1 = $4_1;
        $9_1 = $5_1;
       }
       block19 : {
        if (($9_1 | 0) == ($14_1 | 0) & $6_1 >>> 0 >= $12_1 >>> 0 | $9_1 >>> 0 > $14_1 >>> 0) {
         break block19
        }
        if ($18_1) {
         break block19
        }
        $3_1 = $9_1 + $16_1 | 0;
        $4_1 = $6_1 + $11_1 | 0;
        $3_1 = $4_1 >>> 0 < $11_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
        $5_1 = $4_1 - $12_1 | 0;
        $8_1 = ($3_1 | 0) == ($14_1 | 0) & $4_1 >>> 0 >= $12_1 >>> 0 | $3_1 >>> 0 > $14_1 >>> 0;
        $7_1 = $14_1 - (($6_1 >>> 0 > $12_1 >>> 0) + $9_1 | 0) | 0;
        $4_1 = $3_1 - (($4_1 >>> 0 < $12_1 >>> 0) + $14_1 | 0) | 0;
        if ($8_1 & (($7_1 | 0) == ($4_1 | 0) & $5_1 >>> 0 > $12_1 - $6_1 >>> 0 | $4_1 >>> 0 > $7_1 >>> 0)) {
         break block19
        }
        HEAP32[$0_1 >> 2] = 0;
        break block20;
       }
       $5_1 = $26_1 - ($13_1 >>> 0 < 4) | 0;
       if (!((($5_1 | 0) == ($9_1 | 0) & $13_1 - 4 >>> 0 >= $6_1 >>> 0 | $5_1 >>> 0 > $9_1 >>> 0) & (!$9_1 & $6_1 >>> 0 >= 2 | ($9_1 | 0) != 0))) {
        HEAP32[$0_1 >> 2] = 0;
        break block20;
       }
       HEAP16[$0_1 + 8 >> 1] = $38_1;
       HEAP32[$0_1 + 4 >> 2] = $1_1 + 1;
       break block21;
      }
      $4_1 = $7_1;
      $5_1 = $10_1;
     }
     block22 : {
      if (($5_1 | 0) == ($14_1 | 0) & $4_1 >>> 0 >= $13_1 >>> 0 | $5_1 >>> 0 > $14_1 >>> 0) {
       break block22
      }
      if ($8_1) {
       break block22
      }
      $3_1 = $5_1 + $16_1 | 0;
      $7_1 = $4_1 + $11_1 | 0;
      $3_1 = $7_1 >>> 0 < $11_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
      $8_1 = ($3_1 | 0) == ($14_1 | 0) & $7_1 >>> 0 >= $13_1 >>> 0 | $3_1 >>> 0 > $14_1 >>> 0;
      $10_1 = $14_1 - (($4_1 >>> 0 > $13_1 >>> 0) + $5_1 | 0) | 0;
      $3_1 = $3_1 - (($7_1 >>> 0 < $13_1 >>> 0) + $14_1 | 0) | 0;
      if ($8_1 & (($10_1 | 0) == ($3_1 | 0) & $7_1 - $13_1 >>> 0 > $13_1 - $4_1 >>> 0 | $3_1 >>> 0 > $10_1 >>> 0)) {
       break block22
      }
      HEAP32[$0_1 >> 2] = 0;
      break block20;
     }
     $3_1 = __wasm_i64_mul($26_1, $24_1, 20, 0);
     block23 : {
      $7_1 = i64toi32_i32$HIGH_BITS;
      if (($7_1 | 0) == ($5_1 | 0) & $3_1 >>> 0 <= $4_1 >>> 0 | $5_1 >>> 0 > $7_1 >>> 0) {
       $7_1 = __wasm_i64_mul($26_1, $24_1, -40, -1);
       $6_1 = $7_1 + $6_1 | 0;
       $3_1 = i64toi32_i32$HIGH_BITS + $9_1 | 0;
       $3_1 = $6_1 >>> 0 < $7_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
       if (($3_1 | 0) == ($5_1 | 0) & $4_1 >>> 0 <= $6_1 >>> 0 | $3_1 >>> 0 > $5_1 >>> 0) {
        break block23
       }
      }
      HEAP32[$0_1 >> 2] = 0;
      break block20;
     }
     HEAP16[$0_1 + 8 >> 1] = $38_1;
     HEAP32[$0_1 + 4 >> 2] = $1_1;
    }
    HEAP32[$0_1 >> 2] = $2_1;
   }
   global$0 = $15_1 + 80 | 0;
   return;
  }
  $0_1 = global$0 - 16 | 0;
  global$0 = $0_1;
  HEAP32[$0_1 + 12 >> 2] = $15_1 + 56;
  HEAP32[$0_1 + 8 >> 2] = $15_1 + 72;
  $126($0_1 + 8 | 0, 1060368, $0_1 + 12 | 0, 1060368, 0, $13_1, 1060536);
  wasm2js_trap();
 }
 
 function $131($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0, $14_1 = 0, $15_1 = 0, $16_1 = 0, $17_1 = 0, $18_1 = 0, $19_1 = 0, $20_1 = 0, $21_1 = 0, $22_1 = 0, $23_1 = 0, $24_1 = 0, $25_1 = 0, $26_1 = 0, $27_1 = 0, $28_1 = 0, $29_1 = 0, $30_1 = 0, $31_1 = 0, $32_1 = 0, $33_1 = 0, $34_1 = 0;
  $8_1 = global$0 - 1312 | 0;
  global$0 = $8_1;
  $3_1 = HEAP32[$1_1 + 4 >> 2];
  $11_1 = $3_1;
  folding_inner0 : {
   block27 : {
    block10 : {
     block9 : {
      block19 : {
       block57 : {
        block56 : {
         block38 : {
          block3 : {
           block2 : {
            block1 : {
             block : {
              $6_1 = HEAP32[$1_1 >> 2];
              if ($3_1 | $6_1) {
               $3_1 = HEAP32[$1_1 + 12 >> 2];
               $13_1 = $3_1;
               $7_1 = HEAP32[$1_1 + 8 >> 2];
               if (!($3_1 | $7_1)) {
                break block
               }
               $3_1 = HEAP32[$1_1 + 20 >> 2];
               $4_1 = $3_1;
               $12_1 = HEAP32[$1_1 + 16 >> 2];
               if (!($3_1 | $12_1)) {
                break block1
               }
               $3_1 = $3_1 + $11_1 | 0;
               $9_1 = $6_1 + $12_1 | 0;
               $15_1 = $9_1 >>> 0 < $12_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
               if (($4_1 | 0) == ($15_1 | 0) & $9_1 >>> 0 < $12_1 >>> 0 | $4_1 >>> 0 > $15_1 >>> 0) {
                break block2
               }
               $3_1 = $11_1;
               if (($13_1 | 0) == ($3_1 | 0) & $6_1 >>> 0 < $7_1 >>> 0 | $3_1 >>> 0 < $13_1 >>> 0) {
                break block3
               }
               $18_1 = HEAP8[$1_1 + 26 | 0];
               $11_1 = HEAP16[$1_1 + 24 >> 1];
               HEAP32[$8_1 >> 2] = $6_1;
               HEAP32[$8_1 + 4 >> 2] = $3_1;
               HEAP32[$8_1 + 160 >> 2] = $3_1 ? 2 : 1;
               $160($8_1 + 8 | 0, 0, 152);
               HEAP32[$8_1 + 164 >> 2] = $7_1;
               $1_1 = $13_1;
               HEAP32[$8_1 + 168 >> 2] = $1_1;
               HEAP32[$8_1 + 324 >> 2] = $1_1 ? 2 : 1;
               $160($8_1 + 172 | 0, 0, 152);
               HEAP32[$8_1 + 328 >> 2] = $12_1;
               $1_1 = $4_1;
               HEAP32[$8_1 + 332 >> 2] = $1_1;
               HEAP32[$8_1 + 488 >> 2] = $1_1 ? 2 : 1;
               $160($8_1 + 336 | 0, 0, 152);
               $160($8_1 + 496 | 0, 0, 156);
               HEAP32[$8_1 + 492 >> 2] = 1;
               HEAP32[$8_1 + 652 >> 2] = 1;
               $1_1 = Math_clz32($15_1 - !$9_1 | 0);
               $1_1 = ($1_1 | 0) == 32 ? Math_clz32($9_1 - 1 | 0) + 32 | 0 : $1_1;
               $1_1 = __wasm_i64_mul($11_1 - $1_1 | 0, ($11_1 >> 31) - ($1_1 >>> 0 > $11_1 >>> 0) | 0, 1292913986, 0);
               $3_1 = i64toi32_i32$HIGH_BITS + 19 | 0;
               $3_1 = $1_1 + 1142116480 >>> 0 < 1142116480 ? $3_1 + 1 | 0 : $3_1;
               $15_1 = $3_1 << 16 >> 16;
               block4 : {
                if (($11_1 | 0) >= 0) {
                 $137($8_1, $11_1);
                 $137($8_1 + 164 | 0, $11_1);
                 $137($8_1 + 328 | 0, $11_1);
                 break block4;
                }
                $137($8_1 + 492 | 0, 0 - $11_1 << 16 >> 16);
               }
               block5 : {
                if (($15_1 | 0) < 0) {
                 $1_1 = 0 - $15_1 & 65535;
                 $148($8_1, $1_1);
                 $148($8_1 + 164 | 0, $1_1);
                 $148($8_1 + 328 | 0, $1_1);
                 break block5;
                }
                $148($8_1 + 492 | 0, $3_1 & 32767);
               }
               $159($8_1 + 1148 | 0, $8_1, 164);
               $13_1 = HEAP32[$8_1 + 488 >> 2];
               $1_1 = HEAP32[$8_1 + 1308 >> 2];
               $3_1 = $1_1 >>> 0 < $13_1 >>> 0 ? $13_1 : $1_1;
               if ($3_1 >>> 0 > 40) {
                break folding_inner0
               }
               block7 : {
                if (!$3_1) {
                 $3_1 = 0;
                 break block7;
                }
                block8 : {
                 if (($3_1 | 0) != 1) {
                  $12_1 = $3_1 & 1;
                  $11_1 = $3_1 & 62;
                  $1_1 = $8_1 + 1148 | 0;
                  $9_1 = $8_1 + 328 | 0;
                  while (1) {
                   $6_1 = HEAP32[$9_1 >> 2];
                   $4_1 = $6_1 + HEAP32[$1_1 >> 2] | 0;
                   $5_1 = $4_1 + ($5_1 & 1) | 0;
                   HEAP32[$1_1 >> 2] = $5_1;
                   $6_1 = $4_1 >>> 0 < $6_1 >>> 0 | $4_1 >>> 0 > $5_1 >>> 0;
                   $7_1 = HEAP32[$9_1 + 4 >> 2];
                   $5_1 = $1_1 + 4 | 0;
                   $4_1 = $7_1 + HEAP32[$5_1 >> 2] | 0;
                   $6_1 = $6_1 + $4_1 | 0;
                   HEAP32[$5_1 >> 2] = $6_1;
                   $5_1 = $4_1 >>> 0 < $7_1 >>> 0 | $4_1 >>> 0 > $6_1 >>> 0;
                   $9_1 = $9_1 + 8 | 0;
                   $1_1 = $1_1 + 8 | 0;
                   $10_1 = $10_1 + 2 | 0;
                   if (($11_1 | 0) != ($10_1 | 0)) {
                    continue
                   }
                   break;
                  };
                  if (!$12_1) {
                   break block8
                  }
                 }
                 $1_1 = $10_1 << 2;
                 $4_1 = $1_1 + ($8_1 + 1148 | 0) | 0;
                 $7_1 = $4_1;
                 $6_1 = HEAP32[$4_1 >> 2];
                 $4_1 = HEAP32[$1_1 + ($8_1 + 328 | 0) >> 2];
                 $1_1 = $6_1 + $4_1 | 0;
                 $6_1 = $1_1 + $5_1 | 0;
                 HEAP32[$7_1 >> 2] = $6_1;
                 $5_1 = $1_1 >>> 0 < $4_1 >>> 0 | $1_1 >>> 0 > $6_1 >>> 0;
                }
                if (!$5_1) {
                 break block7
                }
                if (($3_1 | 0) == 40) {
                 break block9
                }
                HEAP32[($8_1 + 1148 | 0) + ($3_1 << 2) >> 2] = 1;
                $3_1 = $3_1 + 1 | 0;
               }
               HEAP32[$8_1 + 1308 >> 2] = $3_1;
               $17_1 = HEAP32[$8_1 + 652 >> 2];
               $1_1 = $3_1 >>> 0 > $17_1 >>> 0 ? $3_1 : $17_1;
               if ($1_1 >>> 0 >= 41) {
                break block10
               }
               $1_1 = $1_1 << 2;
               $6_1 = $8_1 + 1144 | 0;
               block11 : {
                while (1) {
                 $3_1 = 0;
                 if (!$1_1) {
                  break block11
                 }
                 $4_1 = $1_1 + $6_1 | 0;
                 $1_1 = $1_1 - 4 | 0;
                 $3_1 = HEAP32[$1_1 + ($8_1 + 492 | 0) >> 2];
                 $4_1 = HEAP32[$4_1 >> 2];
                 if (($3_1 | 0) == ($4_1 | 0)) {
                  continue
                 }
                 break;
                };
                $3_1 = ($3_1 >>> 0 > $4_1 >>> 0) - ($3_1 >>> 0 < $4_1 >>> 0) | 0;
               }
               block23 : {
                if (($3_1 | 0) >= ($18_1 | 0)) {
                 block12 : {
                  block15 : {
                   block14 : {
                    block13 : {
                     $5_1 = HEAP32[$8_1 + 160 >> 2];
                     if ($5_1 >>> 0 <= 40) {
                      if (!$5_1) {
                       $5_1 = 0;
                       break block12;
                      }
                      $12_1 = $5_1 << 2;
                      $1_1 = $12_1 - 4 | 0;
                      $3_1 = ($1_1 >>> 2 | 0) + 1 | 0;
                      $10_1 = $3_1 & 3;
                      if ($1_1 >>> 0 >= 12) {
                       break block13
                      }
                      $7_1 = 0;
                      $1_1 = $8_1;
                      break block14;
                     }
                     $134(0, $5_1, 40, 1060608);
                     wasm2js_trap();
                    }
                    $9_1 = $3_1 & 2147483644;
                    $7_1 = 0;
                    $1_1 = $8_1;
                    while (1) {
                     $4_1 = __wasm_i64_mul(HEAP32[$1_1 >> 2], 0, 10, 0);
                     $3_1 = i64toi32_i32$HIGH_BITS;
                     $4_1 = $4_1 + $7_1 | 0;
                     $3_1 = $4_1 >>> 0 < $7_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
                     HEAP32[$1_1 >> 2] = $4_1;
                     $4_1 = $1_1 + 4 | 0;
                     $6_1 = $4_1;
                     $11_1 = $3_1;
                     $4_1 = __wasm_i64_mul(HEAP32[$4_1 >> 2], 0, 10, 0) + $3_1 | 0;
                     $3_1 = i64toi32_i32$HIGH_BITS;
                     $3_1 = $4_1 >>> 0 < $11_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
                     HEAP32[$6_1 >> 2] = $4_1;
                     $4_1 = $1_1 + 8 | 0;
                     $11_1 = $4_1;
                     $4_1 = __wasm_i64_mul(HEAP32[$4_1 >> 2], 0, 10, 0) + $3_1 | 0;
                     $6_1 = i64toi32_i32$HIGH_BITS;
                     $6_1 = $4_1 >>> 0 < $3_1 >>> 0 ? $6_1 + 1 | 0 : $6_1;
                     HEAP32[$11_1 >> 2] = $4_1;
                     $3_1 = $1_1 + 12 | 0;
                     $4_1 = $3_1;
                     $11_1 = $6_1;
                     $3_1 = __wasm_i64_mul(HEAP32[$3_1 >> 2], 0, 10, 0) + $6_1 | 0;
                     $6_1 = i64toi32_i32$HIGH_BITS;
                     $6_1 = $3_1 >>> 0 < $11_1 >>> 0 ? $6_1 + 1 | 0 : $6_1;
                     HEAP32[$4_1 >> 2] = $3_1;
                     $7_1 = $6_1;
                     $1_1 = $1_1 + 16 | 0;
                     $9_1 = $9_1 - 4 | 0;
                     if ($9_1) {
                      continue
                     }
                     break;
                    };
                    if (!$10_1) {
                     break block15
                    }
                   }
                   $9_1 = $10_1 << 2;
                   while (1) {
                    $4_1 = __wasm_i64_mul(HEAP32[$1_1 >> 2], 0, 10, 0);
                    $3_1 = i64toi32_i32$HIGH_BITS;
                    $4_1 = $4_1 + $7_1 | 0;
                    $3_1 = $4_1 >>> 0 < $7_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
                    HEAP32[$1_1 >> 2] = $4_1;
                    $1_1 = $1_1 + 4 | 0;
                    $7_1 = $3_1;
                    $9_1 = $9_1 - 4 | 0;
                    if ($9_1) {
                     continue
                    }
                    break;
                   };
                  }
                  if (!$7_1) {
                   break block12
                  }
                  if (($5_1 | 0) == 40) {
                   break block9
                  }
                  HEAP32[$8_1 + $12_1 >> 2] = $7_1;
                  $5_1 = $5_1 + 1 | 0;
                 }
                 HEAP32[$8_1 + 160 >> 2] = $5_1;
                 block16 : {
                  block20 : {
                   block18 : {
                    block17 : {
                     $4_1 = HEAP32[$8_1 + 324 >> 2];
                     if ($4_1 >>> 0 <= 40) {
                      $1_1 = 0;
                      if (!$4_1) {
                       break block16
                      }
                      $12_1 = $4_1 << 2;
                      $1_1 = $12_1 - 4 | 0;
                      $3_1 = ($1_1 >>> 2 | 0) + 1 | 0;
                      $5_1 = $3_1 & 3;
                      if ($1_1 >>> 0 >= 12) {
                       break block17
                      }
                      $7_1 = 0;
                      $1_1 = $8_1 + 164 | 0;
                      break block18;
                     }
                     break block19;
                    }
                    $9_1 = $3_1 & 2147483644;
                    $7_1 = 0;
                    $1_1 = $8_1 + 164 | 0;
                    while (1) {
                     $6_1 = __wasm_i64_mul(HEAP32[$1_1 >> 2], 0, 10, 0);
                     $3_1 = i64toi32_i32$HIGH_BITS;
                     $6_1 = $6_1 + $7_1 | 0;
                     $3_1 = $6_1 >>> 0 < $7_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
                     HEAP32[$1_1 >> 2] = $6_1;
                     $6_1 = $1_1 + 4 | 0;
                     $10_1 = $6_1;
                     $11_1 = $3_1;
                     $6_1 = __wasm_i64_mul(HEAP32[$6_1 >> 2], 0, 10, 0) + $3_1 | 0;
                     $3_1 = i64toi32_i32$HIGH_BITS;
                     $3_1 = $6_1 >>> 0 < $11_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
                     HEAP32[$10_1 >> 2] = $6_1;
                     $6_1 = $1_1 + 8 | 0;
                     $11_1 = $6_1;
                     $10_1 = __wasm_i64_mul(HEAP32[$6_1 >> 2], 0, 10, 0) + $3_1 | 0;
                     $6_1 = i64toi32_i32$HIGH_BITS;
                     $6_1 = $10_1 >>> 0 < $3_1 >>> 0 ? $6_1 + 1 | 0 : $6_1;
                     HEAP32[$11_1 >> 2] = $10_1;
                     $3_1 = $1_1 + 12 | 0;
                     $10_1 = $3_1;
                     $11_1 = $6_1;
                     $3_1 = __wasm_i64_mul(HEAP32[$3_1 >> 2], 0, 10, 0) + $6_1 | 0;
                     $6_1 = i64toi32_i32$HIGH_BITS;
                     $6_1 = $3_1 >>> 0 < $11_1 >>> 0 ? $6_1 + 1 | 0 : $6_1;
                     HEAP32[$10_1 >> 2] = $3_1;
                     $7_1 = $6_1;
                     $1_1 = $1_1 + 16 | 0;
                     $9_1 = $9_1 - 4 | 0;
                     if ($9_1) {
                      continue
                     }
                     break;
                    };
                    if (!$5_1) {
                     break block20
                    }
                   }
                   $9_1 = $5_1 << 2;
                   while (1) {
                    $6_1 = __wasm_i64_mul(HEAP32[$1_1 >> 2], 0, 10, 0);
                    $3_1 = i64toi32_i32$HIGH_BITS;
                    $6_1 = $6_1 + $7_1 | 0;
                    $3_1 = $6_1 >>> 0 < $7_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
                    HEAP32[$1_1 >> 2] = $6_1;
                    $1_1 = $1_1 + 4 | 0;
                    $7_1 = $3_1;
                    $9_1 = $9_1 - 4 | 0;
                    if ($9_1) {
                     continue
                    }
                    break;
                   };
                  }
                  $1_1 = $4_1;
                  if (!$7_1) {
                   break block16
                  }
                  if (($1_1 | 0) == 40) {
                   break block9
                  }
                  HEAP32[$12_1 + ($8_1 + 164 | 0) >> 2] = $7_1;
                  $1_1 = $1_1 + 1 | 0;
                 }
                 HEAP32[$8_1 + 324 >> 2] = $1_1;
                 if ($13_1) {
                  $10_1 = $13_1 << 2;
                  $1_1 = $10_1 - 4 | 0;
                  $3_1 = ($1_1 >>> 2 | 0) + 1 | 0;
                  $5_1 = $3_1 & 3;
                  block22 : {
                   block21 : {
                    if ($1_1 >>> 0 < 12) {
                     $7_1 = 0;
                     $1_1 = $8_1 + 328 | 0;
                     break block21;
                    }
                    $9_1 = $3_1 & 2147483644;
                    $7_1 = 0;
                    $1_1 = $8_1 + 328 | 0;
                    while (1) {
                     $4_1 = __wasm_i64_mul(HEAP32[$1_1 >> 2], 0, 10, 0);
                     $3_1 = i64toi32_i32$HIGH_BITS;
                     $4_1 = $4_1 + $7_1 | 0;
                     $3_1 = $4_1 >>> 0 < $7_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
                     HEAP32[$1_1 >> 2] = $4_1;
                     $4_1 = $1_1 + 4 | 0;
                     $6_1 = $4_1;
                     $12_1 = $3_1;
                     $4_1 = __wasm_i64_mul(HEAP32[$4_1 >> 2], 0, 10, 0) + $3_1 | 0;
                     $3_1 = i64toi32_i32$HIGH_BITS;
                     $3_1 = $4_1 >>> 0 < $12_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
                     HEAP32[$6_1 >> 2] = $4_1;
                     $4_1 = $1_1 + 8 | 0;
                     $12_1 = $4_1;
                     $4_1 = __wasm_i64_mul(HEAP32[$4_1 >> 2], 0, 10, 0) + $3_1 | 0;
                     $6_1 = i64toi32_i32$HIGH_BITS;
                     $6_1 = $4_1 >>> 0 < $3_1 >>> 0 ? $6_1 + 1 | 0 : $6_1;
                     HEAP32[$12_1 >> 2] = $4_1;
                     $3_1 = $1_1 + 12 | 0;
                     $4_1 = $3_1;
                     $12_1 = $6_1;
                     $3_1 = __wasm_i64_mul(HEAP32[$3_1 >> 2], 0, 10, 0) + $6_1 | 0;
                     $6_1 = i64toi32_i32$HIGH_BITS;
                     $6_1 = $3_1 >>> 0 < $12_1 >>> 0 ? $6_1 + 1 | 0 : $6_1;
                     HEAP32[$4_1 >> 2] = $3_1;
                     $7_1 = $6_1;
                     $1_1 = $1_1 + 16 | 0;
                     $9_1 = $9_1 - 4 | 0;
                     if ($9_1) {
                      continue
                     }
                     break;
                    };
                    if (!$5_1) {
                     break block22
                    }
                   }
                   $9_1 = $5_1 << 2;
                   while (1) {
                    $4_1 = __wasm_i64_mul(HEAP32[$1_1 >> 2], 0, 10, 0);
                    $3_1 = i64toi32_i32$HIGH_BITS;
                    $4_1 = $4_1 + $7_1 | 0;
                    $3_1 = $4_1 >>> 0 < $7_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
                    HEAP32[$1_1 >> 2] = $4_1;
                    $1_1 = $1_1 + 4 | 0;
                    $7_1 = $3_1;
                    $9_1 = $9_1 - 4 | 0;
                    if ($9_1) {
                     continue
                    }
                    break;
                   };
                  }
                  if (!$7_1) {
                   HEAP32[$8_1 + 488 >> 2] = $13_1;
                   break block23;
                  }
                  if (($13_1 | 0) == 40) {
                   break block9
                  }
                  HEAP32[$10_1 + ($8_1 + 328 | 0) >> 2] = $7_1;
                  $1_1 = $13_1 + 1 | 0;
                 } else {
                  $1_1 = 0
                 }
                 HEAP32[$8_1 + 488 >> 2] = $1_1;
                 break block23;
                }
                $15_1 = $15_1 + 1 | 0;
               }
               $3_1 = $8_1 + 656 | 0;
               $1_1 = $8_1 + 492 | 0;
               $159($3_1, $1_1, 164);
               $21_1 = $137($3_1, 1);
               $3_1 = $8_1 + 820 | 0;
               $159($3_1, $1_1, 164);
               $22_1 = $137($3_1, 2);
               $3_1 = $8_1 + 984 | 0;
               $159($3_1, $1_1, 164);
               block54 : {
                block44 : {
                 block43 : {
                  $23_1 = $137($3_1, 3);
                  $19_1 = HEAP32[$23_1 + 160 >> 2];
                  $5_1 = HEAP32[$8_1 + 160 >> 2];
                  $4_1 = $5_1 >>> 0 < $19_1 >>> 0 ? $19_1 : $5_1;
                  if ($4_1 >>> 0 <= 40) {
                   $29_1 = $8_1 + 488 | 0;
                   $30_1 = $8_1 + 1144 | 0;
                   $31_1 = $8_1 + 652 | 0;
                   $32_1 = $8_1 + 816 | 0;
                   $33_1 = $8_1 + 980 | 0;
                   $24_1 = HEAP32[$21_1 + 160 >> 2];
                   $25_1 = HEAP32[$22_1 + 160 >> 2];
                   $12_1 = 0;
                   while (1) {
                    $6_1 = $12_1;
                    $1_1 = $4_1 << 2;
                    block25 : {
                     block24 : {
                      while (1) {
                       if (!$1_1) {
                        break block24
                       }
                       $3_1 = $1_1 + $33_1 | 0;
                       $1_1 = $1_1 - 4 | 0;
                       $10_1 = HEAP32[$8_1 + $1_1 >> 2];
                       $3_1 = HEAP32[$3_1 >> 2];
                       if (($10_1 | 0) == ($3_1 | 0)) {
                        continue
                       }
                       break;
                      };
                      $13_1 = 0;
                      if ($3_1 >>> 0 > $10_1 >>> 0) {
                       break block25
                      }
                     }
                     if ($4_1) {
                      $5_1 = 1;
                      $10_1 = 0;
                      block26 : {
                       if (($4_1 | 0) != 1) {
                        $13_1 = $4_1 & 1;
                        $12_1 = $4_1 & 62;
                        $1_1 = $8_1;
                        $9_1 = $1_1 + 984 | 0;
                        while (1) {
                         $7_1 = $5_1 & 1;
                         $5_1 = HEAP32[$1_1 >> 2];
                         $3_1 = $5_1 + (HEAP32[$9_1 >> 2] ^ -1) | 0;
                         $11_1 = $7_1 + $3_1 | 0;
                         HEAP32[$1_1 >> 2] = $11_1;
                         $5_1 = $3_1 >>> 0 < $5_1 >>> 0 | $3_1 >>> 0 > $11_1 >>> 0;
                         $11_1 = $1_1 + 4 | 0;
                         $7_1 = HEAP32[$11_1 >> 2];
                         $3_1 = $7_1 + (HEAP32[$9_1 + 4 >> 2] ^ -1) | 0;
                         $5_1 = $5_1 + $3_1 | 0;
                         HEAP32[$11_1 >> 2] = $5_1;
                         $5_1 = $3_1 >>> 0 < $7_1 >>> 0 | $3_1 >>> 0 > $5_1 >>> 0;
                         $9_1 = $9_1 + 8 | 0;
                         $1_1 = $1_1 + 8 | 0;
                         $10_1 = $10_1 + 2 | 0;
                         if (($12_1 | 0) != ($10_1 | 0)) {
                          continue
                         }
                         break;
                        };
                        if (!$13_1) {
                         break block26
                        }
                       }
                       $3_1 = $10_1 << 2;
                       $10_1 = $3_1 + $8_1 | 0;
                       $1_1 = HEAP32[$10_1 >> 2];
                       $3_1 = $1_1 + (HEAP32[$3_1 + $23_1 >> 2] ^ -1) | 0;
                       $5_1 = $3_1 + $5_1 | 0;
                       HEAP32[$10_1 >> 2] = $5_1;
                       $5_1 = $3_1 >>> 0 > $5_1 >>> 0 | $1_1 >>> 0 > $3_1 >>> 0;
                      }
                      if (!$5_1) {
                       break block27
                      }
                     }
                     HEAP32[$8_1 + 160 >> 2] = $4_1;
                     $5_1 = $4_1;
                     $13_1 = 8;
                    }
                    $4_1 = $5_1 >>> 0 < $25_1 >>> 0 ? $25_1 : $5_1;
                    if ($4_1 >>> 0 >= 41) {
                     break block19
                    }
                    $1_1 = $4_1 << 2;
                    block29 : {
                     block28 : {
                      while (1) {
                       if (!$1_1) {
                        break block28
                       }
                       $3_1 = $1_1 + $32_1 | 0;
                       $1_1 = $1_1 - 4 | 0;
                       $10_1 = HEAP32[$8_1 + $1_1 >> 2];
                       $3_1 = HEAP32[$3_1 >> 2];
                       if (($10_1 | 0) == ($3_1 | 0)) {
                        continue
                       }
                       break;
                      };
                      if ($3_1 >>> 0 <= $10_1 >>> 0) {
                       break block28
                      }
                      $4_1 = $5_1;
                      break block29;
                     }
                     if ($4_1) {
                      $5_1 = 1;
                      $10_1 = 0;
                      block30 : {
                       if (($4_1 | 0) != 1) {
                        $12_1 = $4_1 & 1;
                        $11_1 = $4_1 & 62;
                        $1_1 = $8_1;
                        $9_1 = $1_1 + 820 | 0;
                        while (1) {
                         $7_1 = $5_1 & 1;
                         $5_1 = HEAP32[$1_1 >> 2];
                         $3_1 = $5_1 + (HEAP32[$9_1 >> 2] ^ -1) | 0;
                         $7_1 = $7_1 + $3_1 | 0;
                         HEAP32[$1_1 >> 2] = $7_1;
                         $5_1 = $3_1 >>> 0 < $5_1 >>> 0 | $3_1 >>> 0 > $7_1 >>> 0;
                         $7_1 = $1_1 + 4 | 0;
                         $14_1 = HEAP32[$7_1 >> 2];
                         $3_1 = $14_1 + (HEAP32[$9_1 + 4 >> 2] ^ -1) | 0;
                         $5_1 = $5_1 + $3_1 | 0;
                         HEAP32[$7_1 >> 2] = $5_1;
                         $5_1 = $3_1 >>> 0 < $14_1 >>> 0 | $3_1 >>> 0 > $5_1 >>> 0;
                         $9_1 = $9_1 + 8 | 0;
                         $1_1 = $1_1 + 8 | 0;
                         $10_1 = $10_1 + 2 | 0;
                         if (($11_1 | 0) != ($10_1 | 0)) {
                          continue
                         }
                         break;
                        };
                        if (!$12_1) {
                         break block30
                        }
                       }
                       $3_1 = $10_1 << 2;
                       $10_1 = $3_1 + $8_1 | 0;
                       $1_1 = HEAP32[$10_1 >> 2];
                       $3_1 = $1_1 + (HEAP32[$3_1 + $22_1 >> 2] ^ -1) | 0;
                       $5_1 = $3_1 + $5_1 | 0;
                       HEAP32[$10_1 >> 2] = $5_1;
                       $5_1 = $3_1 >>> 0 > $5_1 >>> 0 | $1_1 >>> 0 > $3_1 >>> 0;
                      }
                      if (!$5_1) {
                       break block27
                      }
                     }
                     HEAP32[$8_1 + 160 >> 2] = $4_1;
                     $13_1 = $13_1 | 4;
                    }
                    $3_1 = $4_1 >>> 0 < $24_1 >>> 0 ? $24_1 : $4_1;
                    if ($3_1 >>> 0 >= 41) {
                     break folding_inner0
                    }
                    $1_1 = $3_1 << 2;
                    block33 : {
                     block32 : {
                      while (1) {
                       if (!$1_1) {
                        break block32
                       }
                       $5_1 = $1_1 + $31_1 | 0;
                       $1_1 = $1_1 - 4 | 0;
                       $10_1 = HEAP32[$8_1 + $1_1 >> 2];
                       $5_1 = HEAP32[$5_1 >> 2];
                       if (($10_1 | 0) == ($5_1 | 0)) {
                        continue
                       }
                       break;
                      };
                      if ($5_1 >>> 0 <= $10_1 >>> 0) {
                       break block32
                      }
                      $3_1 = $4_1;
                      break block33;
                     }
                     if ($3_1) {
                      $5_1 = 1;
                      $10_1 = 0;
                      block34 : {
                       if (($3_1 | 0) != 1) {
                        $12_1 = $3_1 & 1;
                        $11_1 = $3_1 & 62;
                        $1_1 = $8_1;
                        $9_1 = $1_1 + 656 | 0;
                        while (1) {
                         $7_1 = $5_1 & 1;
                         $5_1 = HEAP32[$1_1 >> 2];
                         $4_1 = $5_1 + (HEAP32[$9_1 >> 2] ^ -1) | 0;
                         $7_1 = $7_1 + $4_1 | 0;
                         HEAP32[$1_1 >> 2] = $7_1;
                         $5_1 = $4_1 >>> 0 < $5_1 >>> 0 | $4_1 >>> 0 > $7_1 >>> 0;
                         $7_1 = $1_1 + 4 | 0;
                         $14_1 = HEAP32[$7_1 >> 2];
                         $4_1 = $14_1 + (HEAP32[$9_1 + 4 >> 2] ^ -1) | 0;
                         $5_1 = $5_1 + $4_1 | 0;
                         HEAP32[$7_1 >> 2] = $5_1;
                         $5_1 = $4_1 >>> 0 < $14_1 >>> 0 | $4_1 >>> 0 > $5_1 >>> 0;
                         $9_1 = $9_1 + 8 | 0;
                         $1_1 = $1_1 + 8 | 0;
                         $10_1 = $10_1 + 2 | 0;
                         if (($11_1 | 0) != ($10_1 | 0)) {
                          continue
                         }
                         break;
                        };
                        if (!$12_1) {
                         break block34
                        }
                       }
                       $4_1 = $10_1 << 2;
                       $10_1 = $4_1 + $8_1 | 0;
                       $1_1 = HEAP32[$10_1 >> 2];
                       $4_1 = $1_1 + (HEAP32[$4_1 + $21_1 >> 2] ^ -1) | 0;
                       $5_1 = $4_1 + $5_1 | 0;
                       HEAP32[$10_1 >> 2] = $5_1;
                       $5_1 = $4_1 >>> 0 > $5_1 >>> 0 | $1_1 >>> 0 > $4_1 >>> 0;
                      }
                      if (!$5_1) {
                       break block27
                      }
                     }
                     HEAP32[$8_1 + 160 >> 2] = $3_1;
                     $13_1 = $13_1 + 2 | 0;
                    }
                    $4_1 = $3_1 >>> 0 < $17_1 >>> 0 ? $17_1 : $3_1;
                    if ($4_1 >>> 0 >= 41) {
                     break block19
                    }
                    $1_1 = $4_1 << 2;
                    block36 : {
                     block35 : {
                      while (1) {
                       if (!$1_1) {
                        break block35
                       }
                       $1_1 = $1_1 - 4 | 0;
                       $5_1 = HEAP32[$8_1 + $1_1 >> 2];
                       $10_1 = HEAP32[($8_1 + 492 | 0) + $1_1 >> 2];
                       if (($5_1 | 0) == ($10_1 | 0)) {
                        continue
                       }
                       break;
                      };
                      if ($5_1 >>> 0 >= $10_1 >>> 0) {
                       break block35
                      }
                      $4_1 = $3_1;
                      break block36;
                     }
                     if ($4_1) {
                      $5_1 = 1;
                      $10_1 = 0;
                      block37 : {
                       if (($4_1 | 0) != 1) {
                        $12_1 = $4_1 & 1;
                        $11_1 = $4_1 & 62;
                        $1_1 = $8_1;
                        $9_1 = $1_1 + 492 | 0;
                        while (1) {
                         $7_1 = $5_1 & 1;
                         $5_1 = HEAP32[$1_1 >> 2];
                         $3_1 = $5_1 + (HEAP32[$9_1 >> 2] ^ -1) | 0;
                         $7_1 = $7_1 + $3_1 | 0;
                         HEAP32[$1_1 >> 2] = $7_1;
                         $5_1 = $3_1 >>> 0 < $5_1 >>> 0 | $3_1 >>> 0 > $7_1 >>> 0;
                         $7_1 = $1_1 + 4 | 0;
                         $14_1 = HEAP32[$7_1 >> 2];
                         $3_1 = $14_1 + (HEAP32[$9_1 + 4 >> 2] ^ -1) | 0;
                         $5_1 = $5_1 + $3_1 | 0;
                         HEAP32[$7_1 >> 2] = $5_1;
                         $5_1 = $3_1 >>> 0 < $14_1 >>> 0 | $3_1 >>> 0 > $5_1 >>> 0;
                         $9_1 = $9_1 + 8 | 0;
                         $1_1 = $1_1 + 8 | 0;
                         $10_1 = $10_1 + 2 | 0;
                         if (($11_1 | 0) != ($10_1 | 0)) {
                          continue
                         }
                         break;
                        };
                        if (!$12_1) {
                         break block37
                        }
                       }
                       $3_1 = $10_1 << 2;
                       $10_1 = $3_1 + $8_1 | 0;
                       $1_1 = HEAP32[$10_1 >> 2];
                       $3_1 = $1_1 + (HEAP32[$3_1 + ($8_1 + 492 | 0) >> 2] ^ -1) | 0;
                       $5_1 = $3_1 + $5_1 | 0;
                       HEAP32[$10_1 >> 2] = $5_1;
                       $5_1 = $3_1 >>> 0 > $5_1 >>> 0 | $1_1 >>> 0 > $3_1 >>> 0;
                      }
                      if (!$5_1) {
                       break block27
                      }
                     }
                     HEAP32[$8_1 + 160 >> 2] = $4_1;
                     $13_1 = $13_1 + 1 | 0;
                    }
                    if (($6_1 | 0) == 17) {
                     break block38
                    }
                    HEAP8[$2_1 + $6_1 | 0] = $13_1 + 48;
                    $11_1 = HEAP32[$8_1 + 324 >> 2];
                    $1_1 = $4_1 >>> 0 < $11_1 >>> 0 ? $11_1 : $4_1;
                    if ($1_1 >>> 0 >= 41) {
                     break block10
                    }
                    $12_1 = $6_1 + 1 | 0;
                    $1_1 = $1_1 << 2;
                    block39 : {
                     while (1) {
                      $5_1 = 0;
                      if (!$1_1) {
                       break block39
                      }
                      $1_1 = $1_1 - 4 | 0;
                      $3_1 = HEAP32[$8_1 + $1_1 >> 2];
                      $5_1 = HEAP32[($8_1 + 164 | 0) + $1_1 >> 2];
                      if (($3_1 | 0) == ($5_1 | 0)) {
                       continue
                      }
                      break;
                     };
                     $5_1 = ($3_1 >>> 0 > $5_1 >>> 0) - ($3_1 >>> 0 < $5_1 >>> 0) | 0;
                    }
                    $159($8_1 + 1148 | 0, $8_1, 164);
                    $13_1 = HEAP32[$8_1 + 488 >> 2];
                    $1_1 = HEAP32[$8_1 + 1308 >> 2];
                    $3_1 = $1_1 >>> 0 < $13_1 >>> 0 ? $13_1 : $1_1;
                    if ($3_1 >>> 0 > 40) {
                     break folding_inner0
                    }
                    $7_1 = $5_1;
                    block40 : {
                     if (!$3_1) {
                      $3_1 = 0;
                      break block40;
                     }
                     $5_1 = 0;
                     $10_1 = 0;
                     block41 : {
                      if (($3_1 | 0) != 1) {
                       $16_1 = $3_1 & 1;
                       $34_1 = $3_1 & 62;
                       $1_1 = $8_1 + 1148 | 0;
                       $9_1 = $8_1 + 328 | 0;
                       while (1) {
                        $20_1 = HEAP32[$9_1 >> 2];
                        $14_1 = $20_1 + HEAP32[$1_1 >> 2] | 0;
                        $26_1 = $14_1 + ($5_1 & 1) | 0;
                        HEAP32[$1_1 >> 2] = $26_1;
                        $27_1 = HEAP32[$9_1 + 4 >> 2];
                        $28_1 = $1_1 + 4 | 0;
                        $5_1 = $27_1 + HEAP32[$28_1 >> 2] | 0;
                        $14_1 = $5_1 + ($14_1 >>> 0 < $20_1 >>> 0 | $14_1 >>> 0 > $26_1 >>> 0) | 0;
                        HEAP32[$28_1 >> 2] = $14_1;
                        $5_1 = $5_1 >>> 0 < $27_1 >>> 0 | $5_1 >>> 0 > $14_1 >>> 0;
                        $9_1 = $9_1 + 8 | 0;
                        $1_1 = $1_1 + 8 | 0;
                        $10_1 = $10_1 + 2 | 0;
                        if (($34_1 | 0) != ($10_1 | 0)) {
                         continue
                        }
                        break;
                       };
                       if (!$16_1) {
                        break block41
                       }
                      }
                      $1_1 = $10_1 << 2;
                      $10_1 = $1_1 + ($8_1 + 1148 | 0) | 0;
                      $16_1 = $10_1;
                      $20_1 = $5_1;
                      $5_1 = HEAP32[$1_1 + ($8_1 + 328 | 0) >> 2];
                      $1_1 = $5_1 + HEAP32[$10_1 >> 2] | 0;
                      $10_1 = $20_1 + $1_1 | 0;
                      HEAP32[$16_1 >> 2] = $10_1;
                      $5_1 = $1_1 >>> 0 < $5_1 >>> 0 | $1_1 >>> 0 > $10_1 >>> 0;
                     }
                     if (!$5_1) {
                      break block40
                     }
                     if (($3_1 | 0) == 40) {
                      break block9
                     }
                     HEAP32[($8_1 + 1148 | 0) + ($3_1 << 2) >> 2] = 1;
                     $3_1 = $3_1 + 1 | 0;
                    }
                    HEAP32[$8_1 + 1308 >> 2] = $3_1;
                    $1_1 = $3_1 >>> 0 > $17_1 >>> 0 ? $3_1 : $17_1;
                    if ($1_1 >>> 0 >= 41) {
                     break block10
                    }
                    $1_1 = $1_1 << 2;
                    block42 : {
                     while (1) {
                      $3_1 = 0;
                      if (!$1_1) {
                       break block42
                      }
                      $5_1 = $1_1 + $30_1 | 0;
                      $3_1 = $1_1 + $29_1 | 0;
                      $1_1 = $1_1 - 4 | 0;
                      $3_1 = HEAP32[$3_1 >> 2];
                      $5_1 = HEAP32[$5_1 >> 2];
                      if (($3_1 | 0) == ($5_1 | 0)) {
                       continue
                      }
                      break;
                     };
                     $3_1 = ($3_1 >>> 0 > $5_1 >>> 0) - ($3_1 >>> 0 < $5_1 >>> 0) | 0;
                    }
                    if (($7_1 | 0) < ($18_1 | 0)) {
                     break block43
                    }
                    if (($3_1 | 0) < ($18_1 | 0)) {
                     break block44
                    }
                    $10_1 = 0;
                    $5_1 = 0;
                    block45 : {
                     if (!$4_1) {
                      break block45
                     }
                     $14_1 = $4_1 << 2;
                     $1_1 = $14_1 - 4 | 0;
                     $3_1 = ($1_1 >>> 2 | 0) + 1 | 0;
                     $5_1 = $3_1 & 3;
                     block47 : {
                      block46 : {
                       if ($1_1 >>> 0 < 12) {
                        $7_1 = 0;
                        $1_1 = $8_1;
                        break block46;
                       }
                       $9_1 = $3_1 & 2147483644;
                       $7_1 = 0;
                       $1_1 = $8_1;
                       while (1) {
                        $6_1 = __wasm_i64_mul(HEAP32[$1_1 >> 2], 0, 10, 0);
                        $3_1 = i64toi32_i32$HIGH_BITS;
                        $6_1 = $6_1 + $7_1 | 0;
                        $3_1 = $6_1 >>> 0 < $7_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
                        HEAP32[$1_1 >> 2] = $6_1;
                        $6_1 = $1_1 + 4 | 0;
                        $7_1 = $6_1;
                        $16_1 = $3_1;
                        $6_1 = __wasm_i64_mul(HEAP32[$6_1 >> 2], 0, 10, 0) + $3_1 | 0;
                        $3_1 = i64toi32_i32$HIGH_BITS;
                        $3_1 = $6_1 >>> 0 < $16_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
                        HEAP32[$7_1 >> 2] = $6_1;
                        $6_1 = $1_1 + 8 | 0;
                        $16_1 = $6_1;
                        $7_1 = __wasm_i64_mul(HEAP32[$6_1 >> 2], 0, 10, 0) + $3_1 | 0;
                        $6_1 = i64toi32_i32$HIGH_BITS;
                        $6_1 = $7_1 >>> 0 < $3_1 >>> 0 ? $6_1 + 1 | 0 : $6_1;
                        HEAP32[$16_1 >> 2] = $7_1;
                        $3_1 = $1_1 + 12 | 0;
                        $7_1 = $3_1;
                        $16_1 = $6_1;
                        $3_1 = __wasm_i64_mul(HEAP32[$3_1 >> 2], 0, 10, 0) + $6_1 | 0;
                        $6_1 = i64toi32_i32$HIGH_BITS;
                        $6_1 = $3_1 >>> 0 < $16_1 >>> 0 ? $6_1 + 1 | 0 : $6_1;
                        HEAP32[$7_1 >> 2] = $3_1;
                        $7_1 = $6_1;
                        $1_1 = $1_1 + 16 | 0;
                        $9_1 = $9_1 - 4 | 0;
                        if ($9_1) {
                         continue
                        }
                        break;
                       };
                       if (!$5_1) {
                        break block47
                       }
                      }
                      $9_1 = $5_1 << 2;
                      while (1) {
                       $6_1 = __wasm_i64_mul(HEAP32[$1_1 >> 2], 0, 10, 0);
                       $3_1 = i64toi32_i32$HIGH_BITS;
                       $6_1 = $6_1 + $7_1 | 0;
                       $3_1 = $6_1 >>> 0 < $7_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
                       HEAP32[$1_1 >> 2] = $6_1;
                       $1_1 = $1_1 + 4 | 0;
                       $7_1 = $3_1;
                       $9_1 = $9_1 - 4 | 0;
                       if ($9_1) {
                        continue
                       }
                       break;
                      };
                     }
                     $5_1 = $4_1;
                     if (!$7_1) {
                      break block45
                     }
                     if (($4_1 | 0) == 40) {
                      break block9
                     }
                     HEAP32[$8_1 + $14_1 >> 2] = $7_1;
                     $5_1 = $4_1 + 1 | 0;
                    }
                    HEAP32[$8_1 + 160 >> 2] = $5_1;
                    block48 : {
                     if (!$11_1) {
                      break block48
                     }
                     $14_1 = $11_1 << 2;
                     $1_1 = $14_1 - 4 | 0;
                     $3_1 = ($1_1 >>> 2 | 0) + 1 | 0;
                     $10_1 = $3_1 & 3;
                     block50 : {
                      block49 : {
                       if ($1_1 >>> 0 < 12) {
                        $7_1 = 0;
                        $1_1 = $8_1 + 164 | 0;
                        break block49;
                       }
                       $9_1 = $3_1 & 2147483644;
                       $7_1 = 0;
                       $1_1 = $8_1 + 164 | 0;
                       while (1) {
                        $4_1 = __wasm_i64_mul(HEAP32[$1_1 >> 2], 0, 10, 0);
                        $3_1 = i64toi32_i32$HIGH_BITS;
                        $4_1 = $4_1 + $7_1 | 0;
                        $3_1 = $4_1 >>> 0 < $7_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
                        HEAP32[$1_1 >> 2] = $4_1;
                        $4_1 = $1_1 + 4 | 0;
                        $6_1 = $4_1;
                        $7_1 = $3_1;
                        $4_1 = __wasm_i64_mul(HEAP32[$4_1 >> 2], 0, 10, 0) + $3_1 | 0;
                        $3_1 = i64toi32_i32$HIGH_BITS;
                        $3_1 = $4_1 >>> 0 < $7_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
                        HEAP32[$6_1 >> 2] = $4_1;
                        $4_1 = $1_1 + 8 | 0;
                        $7_1 = $4_1;
                        $4_1 = __wasm_i64_mul(HEAP32[$4_1 >> 2], 0, 10, 0) + $3_1 | 0;
                        $6_1 = i64toi32_i32$HIGH_BITS;
                        $6_1 = $4_1 >>> 0 < $3_1 >>> 0 ? $6_1 + 1 | 0 : $6_1;
                        HEAP32[$7_1 >> 2] = $4_1;
                        $3_1 = $1_1 + 12 | 0;
                        $4_1 = $3_1;
                        $7_1 = $6_1;
                        $3_1 = __wasm_i64_mul(HEAP32[$3_1 >> 2], 0, 10, 0) + $6_1 | 0;
                        $6_1 = i64toi32_i32$HIGH_BITS;
                        $6_1 = $3_1 >>> 0 < $7_1 >>> 0 ? $6_1 + 1 | 0 : $6_1;
                        HEAP32[$4_1 >> 2] = $3_1;
                        $7_1 = $6_1;
                        $1_1 = $1_1 + 16 | 0;
                        $9_1 = $9_1 - 4 | 0;
                        if ($9_1) {
                         continue
                        }
                        break;
                       };
                       if (!$10_1) {
                        break block50
                       }
                      }
                      $9_1 = $10_1 << 2;
                      while (1) {
                       $4_1 = __wasm_i64_mul(HEAP32[$1_1 >> 2], 0, 10, 0);
                       $3_1 = i64toi32_i32$HIGH_BITS;
                       $4_1 = $4_1 + $7_1 | 0;
                       $3_1 = $4_1 >>> 0 < $7_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
                       HEAP32[$1_1 >> 2] = $4_1;
                       $1_1 = $1_1 + 4 | 0;
                       $7_1 = $3_1;
                       $9_1 = $9_1 - 4 | 0;
                       if ($9_1) {
                        continue
                       }
                       break;
                      };
                     }
                     if (!$7_1) {
                      $10_1 = $11_1;
                      break block48;
                     }
                     if (($11_1 | 0) == 40) {
                      break block9
                     }
                     HEAP32[$14_1 + ($8_1 + 164 | 0) >> 2] = $7_1;
                     $10_1 = $11_1 + 1 | 0;
                    }
                    HEAP32[$8_1 + 324 >> 2] = $10_1;
                    block51 : {
                     if (!$13_1) {
                      $13_1 = 0;
                      break block51;
                     }
                     $11_1 = $13_1 << 2;
                     $1_1 = $11_1 - 4 | 0;
                     $3_1 = ($1_1 >>> 2 | 0) + 1 | 0;
                     $10_1 = $3_1 & 3;
                     block53 : {
                      block52 : {
                       if ($1_1 >>> 0 < 12) {
                        $7_1 = 0;
                        $1_1 = $8_1 + 328 | 0;
                        break block52;
                       }
                       $9_1 = $3_1 & 2147483644;
                       $7_1 = 0;
                       $1_1 = $8_1 + 328 | 0;
                       while (1) {
                        $4_1 = __wasm_i64_mul(HEAP32[$1_1 >> 2], 0, 10, 0);
                        $3_1 = i64toi32_i32$HIGH_BITS;
                        $4_1 = $4_1 + $7_1 | 0;
                        $3_1 = $4_1 >>> 0 < $7_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
                        HEAP32[$1_1 >> 2] = $4_1;
                        $4_1 = $1_1 + 4 | 0;
                        $6_1 = $4_1;
                        $7_1 = $3_1;
                        $4_1 = __wasm_i64_mul(HEAP32[$4_1 >> 2], 0, 10, 0) + $3_1 | 0;
                        $3_1 = i64toi32_i32$HIGH_BITS;
                        $3_1 = $4_1 >>> 0 < $7_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
                        HEAP32[$6_1 >> 2] = $4_1;
                        $4_1 = $1_1 + 8 | 0;
                        $7_1 = $4_1;
                        $4_1 = __wasm_i64_mul(HEAP32[$4_1 >> 2], 0, 10, 0) + $3_1 | 0;
                        $6_1 = i64toi32_i32$HIGH_BITS;
                        $6_1 = $4_1 >>> 0 < $3_1 >>> 0 ? $6_1 + 1 | 0 : $6_1;
                        HEAP32[$7_1 >> 2] = $4_1;
                        $3_1 = $1_1 + 12 | 0;
                        $4_1 = $3_1;
                        $7_1 = $6_1;
                        $3_1 = __wasm_i64_mul(HEAP32[$3_1 >> 2], 0, 10, 0) + $6_1 | 0;
                        $6_1 = i64toi32_i32$HIGH_BITS;
                        $6_1 = $3_1 >>> 0 < $7_1 >>> 0 ? $6_1 + 1 | 0 : $6_1;
                        HEAP32[$4_1 >> 2] = $3_1;
                        $7_1 = $6_1;
                        $1_1 = $1_1 + 16 | 0;
                        $9_1 = $9_1 - 4 | 0;
                        if ($9_1) {
                         continue
                        }
                        break;
                       };
                       if (!$10_1) {
                        break block53
                       }
                      }
                      $9_1 = $10_1 << 2;
                      while (1) {
                       $4_1 = __wasm_i64_mul(HEAP32[$1_1 >> 2], 0, 10, 0);
                       $3_1 = i64toi32_i32$HIGH_BITS;
                       $4_1 = $4_1 + $7_1 | 0;
                       $3_1 = $4_1 >>> 0 < $7_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
                       HEAP32[$1_1 >> 2] = $4_1;
                       $1_1 = $1_1 + 4 | 0;
                       $7_1 = $3_1;
                       $9_1 = $9_1 - 4 | 0;
                       if ($9_1) {
                        continue
                       }
                       break;
                      };
                     }
                     if (!$7_1) {
                      break block51
                     }
                     if (($13_1 | 0) == 40) {
                      break block9
                     }
                     HEAP32[$11_1 + ($8_1 + 328 | 0) >> 2] = $7_1;
                     $13_1 = $13_1 + 1 | 0;
                    }
                    HEAP32[$8_1 + 488 >> 2] = $13_1;
                    $4_1 = $5_1 >>> 0 < $19_1 >>> 0 ? $19_1 : $5_1;
                    if ($4_1 >>> 0 < 41) {
                     continue
                    }
                    break;
                   };
                  }
                  break block19;
                 }
                 if (($3_1 | 0) >= ($18_1 | 0)) {
                  break block54
                 }
                 $137($8_1, 1);
                 $1_1 = HEAP32[$8_1 + 160 >> 2];
                 $1_1 = $1_1 >>> 0 < $17_1 >>> 0 ? $17_1 : $1_1;
                 if ($1_1 >>> 0 >= 41) {
                  break block10
                 }
                 $1_1 = $1_1 << 2;
                 $3_1 = $8_1 - 4 | 0;
                 $4_1 = $8_1 + 488 | 0;
                 while (1) {
                  if (!$1_1) {
                   break block44
                  }
                  $5_1 = $1_1 + $4_1 | 0;
                  $10_1 = $1_1 + $3_1 | 0;
                  $1_1 = $1_1 - 4 | 0;
                  $10_1 = HEAP32[$10_1 >> 2];
                  $5_1 = HEAP32[$5_1 >> 2];
                  if (($10_1 | 0) == ($5_1 | 0)) {
                   continue
                  }
                  break;
                 };
                 if ($5_1 >>> 0 > $10_1 >>> 0) {
                  break block54
                 }
                }
                $3_1 = $2_1 + $12_1 | 0;
                $9_1 = -1;
                $1_1 = $6_1;
                block55 : {
                 while (1) {
                  if (($1_1 | 0) == -1) {
                   break block55
                  }
                  $9_1 = $9_1 + 1 | 0;
                  $4_1 = $1_1 + $2_1 | 0;
                  $1_1 = $1_1 - 1 | 0;
                  if (HEAPU8[$4_1 | 0] == 57) {
                   continue
                  }
                  break;
                 };
                 $1_1 = $1_1 + $2_1 | 0;
                 $3_1 = $1_1 + 1 | 0;
                 HEAP8[$3_1 | 0] = HEAPU8[$3_1 | 0] + 1;
                 if (!$9_1) {
                  break block54
                 }
                 $160($1_1 + 2 | 0, 48, $9_1);
                 break block54;
                }
                HEAP8[$2_1 | 0] = 49;
                if ($6_1) {
                 $160($2_1 + 1 | 0, 48, $6_1)
                }
                if ($12_1 >>> 0 >= 17) {
                 break block56
                }
                HEAP8[$3_1 | 0] = 48;
                $15_1 = $15_1 + 1 | 0;
                $12_1 = $6_1 + 2 | 0;
               }
               if ($12_1 >>> 0 <= 17) {
                break block57
               }
               $134(0, $12_1, 17, 1063316);
               wasm2js_trap();
              }
              $127(1062504, 28, 1063220);
              wasm2js_trap();
             }
             $127(1062696, 29, 1063236);
             wasm2js_trap();
            }
            $127(1062744, 28, 1063252);
            wasm2js_trap();
           }
           $127(1062988, 54, 1063348);
           wasm2js_trap();
          }
          $127(1062916, 55, 1063332);
          wasm2js_trap();
         }
         $135(17, 17, 1063284);
         wasm2js_trap();
        }
        $135($12_1, 17, 1063300);
        wasm2js_trap();
       }
       HEAP16[$0_1 + 8 >> 1] = $15_1;
       HEAP32[$0_1 + 4 >> 2] = $12_1;
       HEAP32[$0_1 >> 2] = $2_1;
       global$0 = $8_1 + 1312 | 0;
       return;
      }
      $134(0, $4_1, 40, 1060608);
      wasm2js_trap();
     }
     $135(40, 40, 1060608);
     wasm2js_trap();
    }
    $134(0, $1_1, 40, 1060608);
    wasm2js_trap();
   }
   $127(1060579, 26, 1060608);
   wasm2js_trap();
  }
  $134(0, $3_1, 40, 1060608);
  wasm2js_trap();
 }
 
 function $132($0_1, $1_1, $2_1) {
  var $3_1 = 0;
  $3_1 = global$0 - 32 | 0;
  global$0 = $3_1;
  HEAP32[$3_1 + 16 >> 2] = $1_1;
  HEAP32[$3_1 + 12 >> 2] = $0_1;
  HEAP16[$3_1 + 28 >> 1] = 1;
  HEAP32[$3_1 + 24 >> 2] = $2_1;
  HEAP32[$3_1 + 20 >> 2] = $3_1 + 12;
  $1_1 = global$0 - 16 | 0;
  global$0 = $1_1;
  $2_1 = $3_1 + 20 | 0;
  $3_1 = HEAP32[$2_1 >> 2];
  $0_1 = HEAP32[$2_1 + 4 >> 2];
  HEAP32[$1_1 + 12 >> 2] = $2_1;
  HEAP32[$1_1 + 4 >> 2] = $3_1;
  HEAP32[$1_1 + 8 >> 2] = $0_1;
  $0_1 = global$0 - 16 | 0;
  global$0 = $0_1;
  $1_1 = $1_1 + 4 | 0;
  $2_1 = HEAP32[$1_1 >> 2];
  $3_1 = HEAP32[$2_1 + 4 >> 2];
  if ($3_1 & 1) {
   $2_1 = HEAP32[$2_1 >> 2];
   HEAP32[$0_1 + 4 >> 2] = $3_1 >>> 1;
   HEAP32[$0_1 >> 2] = $2_1;
   $2_1 = $0_1;
   $0_1 = HEAP32[$1_1 + 8 >> 2];
   $90($2_1, 1059772, HEAP32[$1_1 + 4 >> 2], HEAPU8[$0_1 + 8 | 0], HEAPU8[$0_1 + 9 | 0]);
   wasm2js_trap();
  }
  HEAP32[$0_1 >> 2] = -1;
  HEAP32[$0_1 + 12 >> 2] = $1_1;
  $2_1 = $0_1;
  $0_1 = HEAP32[$1_1 + 8 >> 2];
  $90($2_1, 1059800, HEAP32[$1_1 + 4 >> 2], HEAPU8[$0_1 + 8 | 0], HEAPU8[$0_1 + 9 | 0]);
  wasm2js_trap();
 }
 
 function $133($0_1, $1_1, $2_1, $3_1) {
  var $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0;
  $6_1 = global$0 - 16 | 0;
  global$0 = $6_1;
  block1 : {
   block : {
    if (!($3_1 & 1)) {
     $5_1 = HEAPU8[$2_1 | 0];
     if ($5_1) {
      break block
     }
     $4_1 = 0;
     break block1;
    }
    $4_1 = FUNCTION_TABLE[HEAP32[$1_1 + 12 >> 2]]($0_1, $2_1, $3_1 >>> 1 | 0) | 0;
    break block1;
   }
   $10_1 = HEAP32[$1_1 + 12 >> 2];
   while (1) {
    $4_1 = $2_1 + 1 | 0;
    block5 : {
     block3 : {
      block4 : {
       block2 : {
        if ($5_1 << 24 >> 24 < 0) {
         if (($5_1 | 0) == 128) {
          break block2
         }
         if (($5_1 | 0) != 192) {
          break block3
         }
         HEAP32[$6_1 + 4 >> 2] = $1_1;
         HEAP32[$6_1 >> 2] = $0_1;
         HEAP32[$6_1 + 8 >> 2] = 1610612768;
         HEAP32[$6_1 + 12 >> 2] = 0;
         $2_1 = ($8_1 << 3) + $3_1 | 0;
         if (!(FUNCTION_TABLE[HEAP32[$2_1 + 4 >> 2]](HEAP32[$2_1 >> 2], $6_1) | 0)) {
          break block4
         }
         $4_1 = 1;
         break block1;
        }
        if (!(FUNCTION_TABLE[$10_1 | 0]($0_1, $4_1, $5_1) | 0)) {
         $2_1 = $4_1 + $5_1 | 0;
         break block5;
        }
        $4_1 = 1;
        break block1;
       }
       $4_1 = $2_1 + 3 | 0;
       $2_1 = HEAPU8[$2_1 + 1 | 0] | HEAPU8[$2_1 + 2 | 0] << 8;
       if (!(FUNCTION_TABLE[$10_1 | 0]($0_1, $4_1, $2_1) | 0)) {
        $2_1 = $2_1 + $4_1 | 0;
        break block5;
       }
       $4_1 = 1;
       break block1;
      }
      $8_1 = $8_1 + 1 | 0;
      $2_1 = $4_1;
      break block5;
     }
     $11_1 = 1610612768;
     if ($5_1 & 1) {
      $11_1 = HEAPU8[$2_1 + 1 | 0] | HEAPU8[$2_1 + 2 | 0] << 8 | (HEAPU8[$2_1 + 3 | 0] << 16 | HEAPU8[$2_1 + 4 | 0] << 24);
      $4_1 = $2_1 + 5 | 0;
     }
     $7_1 = 0;
     block6 : {
      if (!($5_1 & 2)) {
       $9_1 = 0;
       $2_1 = $4_1;
       break block6;
      }
      $9_1 = HEAPU8[$4_1 | 0] | HEAPU8[$4_1 + 1 | 0] << 8;
      $2_1 = $4_1 + 2 | 0;
     }
     if ($5_1 & 4) {
      $7_1 = HEAPU8[$2_1 | 0] | HEAPU8[$2_1 + 1 | 0] << 8;
      $2_1 = $2_1 + 2 | 0;
     }
     if ($5_1 & 8) {
      $8_1 = HEAPU8[$2_1 | 0] | HEAPU8[$2_1 + 1 | 0] << 8;
      $2_1 = $2_1 + 2 | 0;
     }
     $9_1 = $5_1 & 16 ? HEAPU16[(($9_1 << 3) + $3_1 | 0) + 4 >> 1] : $9_1;
     if ($5_1 & 32) {
      $7_1 = HEAPU16[(($7_1 << 3) + $3_1 | 0) + 4 >> 1]
     }
     HEAP16[$6_1 + 14 >> 1] = $7_1;
     HEAP16[$6_1 + 12 >> 1] = $9_1;
     HEAP32[$6_1 + 8 >> 2] = $11_1;
     HEAP32[$6_1 + 4 >> 2] = $1_1;
     HEAP32[$6_1 >> 2] = $0_1;
     $7_1 = ($8_1 << 3) + $3_1 | 0;
     $4_1 = 1;
     if (FUNCTION_TABLE[HEAP32[$7_1 + 4 >> 2]](HEAP32[$7_1 >> 2], $6_1) | 0) {
      break block1
     }
     $8_1 = $8_1 + 1 | 0;
    }
    $5_1 = HEAPU8[$2_1 | 0];
    if ($5_1) {
     continue
    }
    break;
   };
   $4_1 = 0;
  }
  global$0 = $6_1 + 16 | 0;
  return $4_1;
 }
 
 function $134($0_1, $1_1, $2_1, $3_1) {
  var $4_1 = 0;
  $4_1 = global$0 - 32 | 0;
  global$0 = $4_1;
  block2 : {
   if ($0_1 >>> 0 <= $2_1 >>> 0) {
    if ($1_1 >>> 0 > $2_1 >>> 0) {
     break block2
    }
    if ($0_1 >>> 0 <= $1_1 >>> 0) {
     break block2
    }
    HEAP32[$4_1 + 8 >> 2] = $0_1;
    HEAP32[$4_1 + 12 >> 2] = $1_1;
    HEAP32[$4_1 + 24 >> 2] = $4_1 + 12;
    HEAP32[$4_1 + 28 >> 2] = 3;
    HEAP32[$4_1 + 16 >> 2] = $4_1 + 8;
    HEAP32[$4_1 + 20 >> 2] = 3;
    $132(1048603, $4_1 + 16 | 0, $3_1);
    wasm2js_trap();
   }
   HEAP32[$4_1 + 8 >> 2] = $0_1;
   HEAP32[$4_1 + 12 >> 2] = $2_1;
   HEAP32[$4_1 + 24 >> 2] = $4_1 + 12;
   HEAP32[$4_1 + 28 >> 2] = 3;
   HEAP32[$4_1 + 16 >> 2] = $4_1 + 8;
   HEAP32[$4_1 + 20 >> 2] = 3;
   $132(1048769, $4_1 + 16 | 0, $3_1);
   wasm2js_trap();
  }
  HEAP32[$4_1 + 8 >> 2] = $1_1;
  HEAP32[$4_1 + 12 >> 2] = $2_1;
  HEAP32[$4_1 + 24 >> 2] = $4_1 + 12;
  HEAP32[$4_1 + 28 >> 2] = 3;
  HEAP32[$4_1 + 16 >> 2] = $4_1 + 8;
  HEAP32[$4_1 + 20 >> 2] = 3;
  $132(1048826, $4_1 + 16 | 0, $3_1);
  wasm2js_trap();
 }
 
 function $135($0_1, $1_1, $2_1) {
  var $3_1 = 0;
  $3_1 = global$0 - 32 | 0;
  global$0 = $3_1;
  HEAP32[$3_1 + 12 >> 2] = $1_1;
  HEAP32[$3_1 + 8 >> 2] = $0_1;
  HEAP32[$3_1 + 24 >> 2] = $3_1 + 8;
  HEAP32[$3_1 + 28 >> 2] = 3;
  HEAP32[$3_1 + 16 >> 2] = $3_1 + 12;
  HEAP32[$3_1 + 20 >> 2] = 3;
  $132(1048643, $3_1 + 16 | 0, $2_1);
  wasm2js_trap();
 }
 
 function $136($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0, $14_1 = 0, $15_1 = 0, $16_1 = 0, $17_1 = 0, $18_1 = 0, $19_1 = 0;
  $9_1 = global$0 - 160 | 0;
  global$0 = $9_1;
  $160($9_1, 0, 160);
  block : {
   block1 : {
    $5_1 = HEAP32[$0_1 + 160 >> 2];
    if ($5_1 >>> 0 >= $2_1 >>> 0) {
     if ($5_1 >>> 0 >= 41) {
      break block
     }
     $16_1 = ($2_1 << 2) + $1_1 | 0;
     block2 : {
      block3 : {
       if ($5_1) {
        $19_1 = $5_1 + 1 | 0;
        $17_1 = $5_1 << 2;
        while (1) {
         $3_1 = ($7_1 << 2) + $9_1 | 0;
         while (1) {
          $2_1 = $7_1;
          $6_1 = $3_1;
          if (($1_1 | 0) == ($16_1 | 0)) {
           break block1
          }
          $3_1 = $3_1 + 4 | 0;
          $7_1 = $2_1 + 1 | 0;
          $15_1 = HEAP32[$1_1 >> 2];
          $11_1 = $1_1 + 4 | 0;
          $1_1 = $11_1;
          if (!$15_1) {
           continue
          }
          break;
         };
         $4_1 = 0;
         $13_1 = $17_1;
         $1_1 = $2_1;
         $3_1 = $0_1;
         while (1) {
          if ($1_1 >>> 0 >= 40) {
           break block2
          }
          $12_1 = HEAP32[$6_1 >> 2];
          $10_1 = $12_1 + $4_1 | 0;
          $4_1 = $10_1 >>> 0 < $12_1 >>> 0;
          $18_1 = __wasm_i64_mul(HEAP32[$3_1 >> 2], 0, $15_1, 0);
          $12_1 = $18_1 + $10_1 | 0;
          $4_1 = i64toi32_i32$HIGH_BITS + $4_1 | 0;
          $4_1 = $18_1 >>> 0 > $12_1 >>> 0 ? $4_1 + 1 | 0 : $4_1;
          HEAP32[$6_1 >> 2] = $12_1;
          $6_1 = $6_1 + 4 | 0;
          $1_1 = $1_1 + 1 | 0;
          $3_1 = $3_1 + 4 | 0;
          $13_1 = $13_1 - 4 | 0;
          if ($13_1) {
           continue
          }
          break;
         };
         if ($4_1) {
          $1_1 = $2_1 + $5_1 | 0;
          if ($1_1 >>> 0 >= 40) {
           break block3
          }
          HEAP32[($1_1 << 2) + $9_1 >> 2] = $4_1;
          $1_1 = $19_1;
         } else {
          $1_1 = $5_1
         }
         $1_1 = $1_1 + $2_1 | 0;
         $8_1 = $1_1 >>> 0 < $8_1 >>> 0 ? $8_1 : $1_1;
         $1_1 = $11_1;
         continue;
        };
       }
       while (1) {
        if (($1_1 | 0) == ($16_1 | 0)) {
         break block1
        }
        $6_1 = $6_1 + 1 | 0;
        $2_1 = HEAP32[$1_1 >> 2];
        $1_1 = $1_1 + 4 | 0;
        if (!$2_1) {
         continue
        }
        $2_1 = $6_1 - 1 | 0;
        $8_1 = $2_1 >>> 0 < $8_1 >>> 0 ? $8_1 : $2_1;
        continue;
       };
      }
      $135($1_1, 40, 1060608);
      wasm2js_trap();
     }
     $135($1_1, 40, 1060608);
     wasm2js_trap();
    }
    if ($5_1 >>> 0 >= 41) {
     break block
    }
    $12_1 = $2_1 + 1 | 0;
    $19_1 = $2_1 << 2;
    $16_1 = ($5_1 << 2) + $0_1 | 0;
    $3_1 = $0_1;
    block4 : {
     while (1) {
      $7_1 = ($13_1 << 2) + $9_1 | 0;
      while (1) {
       $11_1 = $13_1;
       $6_1 = $7_1;
       if (($3_1 | 0) == ($16_1 | 0)) {
        break block1
       }
       $7_1 = $6_1 + 4 | 0;
       $13_1 = $11_1 + 1 | 0;
       $17_1 = HEAP32[$3_1 >> 2];
       $15_1 = $3_1 + 4 | 0;
       $3_1 = $15_1;
       if (!$17_1) {
        continue
       }
       break;
      };
      $4_1 = 0;
      $5_1 = $19_1;
      $3_1 = $11_1;
      $7_1 = $1_1;
      while (1) {
       if ($3_1 >>> 0 >= 40) {
        break block4
       }
       $14_1 = $4_1;
       $4_1 = HEAP32[$6_1 >> 2];
       $10_1 = $14_1 + $4_1 | 0;
       $18_1 = $4_1 >>> 0 > $10_1 >>> 0;
       $14_1 = $10_1;
       $10_1 = __wasm_i64_mul(HEAP32[$7_1 >> 2], 0, $17_1, 0);
       $14_1 = $14_1 + $10_1 | 0;
       $4_1 = i64toi32_i32$HIGH_BITS + $18_1 | 0;
       HEAP32[$6_1 >> 2] = $14_1;
       $4_1 = $10_1 >>> 0 > $14_1 >>> 0 ? $4_1 + 1 | 0 : $4_1;
       $6_1 = $6_1 + 4 | 0;
       $3_1 = $3_1 + 1 | 0;
       $7_1 = $7_1 + 4 | 0;
       $5_1 = $5_1 - 4 | 0;
       if ($5_1) {
        continue
       }
       break;
      };
      block5 : {
       if ($4_1) {
        $3_1 = $2_1 + $11_1 | 0;
        if ($3_1 >>> 0 >= 40) {
         break block5
        }
        HEAP32[($3_1 << 2) + $9_1 >> 2] = $4_1;
        $3_1 = $12_1;
       } else {
        $3_1 = $2_1
       }
       $3_1 = $3_1 + $11_1 | 0;
       $8_1 = $3_1 >>> 0 < $8_1 >>> 0 ? $8_1 : $3_1;
       $3_1 = $15_1;
       continue;
      }
      break;
     };
     $135($3_1, 40, 1060608);
     wasm2js_trap();
    }
    $135($3_1, 40, 1060608);
    wasm2js_trap();
   }
   $159($0_1, $9_1, 160);
   HEAP32[$0_1 + 160 >> 2] = $8_1;
   global$0 = $9_1 + 160 | 0;
   return;
  }
  $134(0, $5_1, 40, 1060608);
  wasm2js_trap();
 }
 
 function $137($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0;
  block4 : {
   block3 : {
    if ($1_1 >>> 0 < 1280) {
     $5_1 = $1_1 >>> 5 | 0;
     block1 : {
      block : {
       $2_1 = HEAP32[$0_1 + 160 >> 2];
       if ($2_1) {
        $3_1 = $2_1 - 1 | 0;
        $7_1 = (($2_1 << 2) + $0_1 | 0) - 4 | 0;
        $4_1 = (($2_1 + $5_1 << 2) + $0_1 | 0) - 4 | 0;
        $2_1 = $2_1 >>> 0 < 41;
        while (1) {
         if (!$2_1) {
          break block
         }
         $6_1 = $3_1 + $5_1 | 0;
         if ($6_1 >>> 0 >= 40) {
          break block1
         }
         HEAP32[$4_1 >> 2] = HEAP32[$7_1 >> 2];
         $7_1 = $7_1 - 4 | 0;
         $4_1 = $4_1 - 4 | 0;
         $3_1 = $3_1 - 1 | 0;
         if (($3_1 | 0) != -1) {
          continue
         }
         break;
        };
       }
       $4_1 = $1_1 & 31;
       block2 : {
        if (!$5_1) {
         break block2
        }
        $1_1 = $5_1 << 2;
        if (!$1_1) {
         break block2
        }
        $160($0_1, 0, $1_1);
       }
       $3_1 = HEAP32[$0_1 + 160 >> 2];
       $1_1 = $3_1 + $5_1 | 0;
       if (!$4_1) {
        HEAP32[$0_1 + 160 >> 2] = $1_1;
        return $0_1;
       }
       $2_1 = $1_1 - 1 | 0;
       if ($2_1 >>> 0 > 39) {
        break block3
       }
       $7_1 = $1_1;
       $6_1 = 32 - $4_1 | 0;
       $2_1 = HEAP32[($2_1 << 2) + $0_1 >> 2] >>> $6_1 | 0;
       if (!$2_1) {
        break block4
       }
       if ($1_1 >>> 0 <= 39) {
        HEAP32[($1_1 << 2) + $0_1 >> 2] = $2_1;
        $7_1 = $1_1 + 1 | 0;
        break block4;
       }
       $135($1_1, 40, 1060608);
       wasm2js_trap();
      }
      $135($3_1, 40, 1060608);
      wasm2js_trap();
     }
     $135($6_1, 40, 1060608);
     wasm2js_trap();
    }
    $127(1060624, 29, 1060608);
    wasm2js_trap();
   }
   $135($2_1, 40, 1060608);
   wasm2js_trap();
  }
  $9_1 = $5_1 + 1 | 0;
  block5 : {
   if ($1_1 >>> 0 <= $9_1 >>> 0) {
    break block5
   }
   block6 : {
    if ($3_1 & 1) {
     $2_1 = $1_1;
     break block6;
    }
    $2_1 = $1_1 - 1 | 0;
    $8_1 = ($2_1 << 2) + $0_1 | 0;
    HEAP32[$8_1 >> 2] = HEAP32[$8_1 >> 2] << $4_1 | HEAP32[(($1_1 << 2) + $0_1 | 0) - 8 >> 2] >>> $6_1;
   }
   if (($3_1 | 0) == 2) {
    break block5
   }
   $3_1 = (($2_1 << 2) + $0_1 | 0) - 12 | 0;
   while (1) {
    $1_1 = $3_1 + 8 | 0;
    $10_1 = $1_1;
    $11_1 = HEAP32[$1_1 >> 2] << $4_1;
    $1_1 = $3_1 + 4 | 0;
    $8_1 = HEAP32[$1_1 >> 2];
    HEAP32[$10_1 >> 2] = $11_1 | $8_1 >>> $6_1;
    HEAP32[$1_1 >> 2] = $8_1 << $4_1 | HEAP32[$3_1 >> 2] >>> $6_1;
    $3_1 = $3_1 - 8 | 0;
    $2_1 = $2_1 - 2 | 0;
    if ($9_1 >>> 0 < $2_1 >>> 0) {
     continue
    }
    break;
   };
  }
  $1_1 = ($5_1 << 2) + $0_1 | 0;
  HEAP32[$1_1 >> 2] = HEAP32[$1_1 >> 2] << $4_1;
  HEAP32[$0_1 + 160 >> 2] = $7_1;
  return $0_1;
 }
 
 function $138($0_1, $1_1, $2_1, $3_1, $4_1, $5_1) {
  var $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0;
  $8_1 = HEAP32[$0_1 + 8 >> 2];
  $9_1 = $8_1 & 2097152;
  $10_1 = $9_1 ? 43 : -1;
  $9_1 = ($1_1 ? $9_1 >>> 21 | 0 : 1) + $5_1 | 0;
  block : {
   if (!($8_1 & 8388608)) {
    $2_1 = 0;
    break block;
   }
   block1 : {
    if ($3_1 >>> 0 >= 16) {
     $6_1 = $139($2_1, $3_1);
     break block1;
    }
    if (!$3_1) {
     break block1
    }
    $11_1 = $3_1 & 3;
    if ($3_1 >>> 0 >= 4) {
     $12_1 = $3_1 & 12;
     while (1) {
      $13_1 = $6_1;
      $6_1 = $2_1 + $7_1 | 0;
      $6_1 = ((($13_1 + (HEAP8[$6_1 | 0] > -65) | 0) + (HEAP8[$6_1 + 1 | 0] > -65) | 0) + (HEAP8[$6_1 + 2 | 0] > -65) | 0) + (HEAP8[$6_1 + 3 | 0] > -65) | 0;
      $7_1 = $7_1 + 4 | 0;
      if (($12_1 | 0) != ($7_1 | 0)) {
       continue
      }
      break;
     };
     if (!$11_1) {
      break block1
     }
    }
    $7_1 = $2_1 + $7_1 | 0;
    while (1) {
     $6_1 = (HEAP8[$7_1 | 0] > -65) + $6_1 | 0;
     $7_1 = $7_1 + 1 | 0;
     $11_1 = $11_1 - 1 | 0;
     if ($11_1) {
      continue
     }
     break;
    };
   }
   $9_1 = $6_1 + $9_1 | 0;
  }
  $11_1 = $1_1 ? $10_1 : 45;
  $10_1 = HEAPU16[$0_1 + 12 >> 1];
  block6 : {
   if ($10_1 >>> 0 > $9_1 >>> 0) {
    block7 : {
     block5 : {
      if (!($8_1 & 16777216)) {
       $9_1 = $10_1 - $9_1 | 0;
       $6_1 = 0;
       $1_1 = 0;
       block4 : {
        block3 : {
         switch (($8_1 >>> 29 & 3) - 1 | 0) {
         case 0:
         case 2:
          $1_1 = $9_1;
          break block4;
         case 1:
          break block3;
         default:
          break block4;
         };
        }
        $1_1 = ($9_1 & 65534) >>> 1 | 0;
       }
       $10_1 = $8_1 & 2097151;
       $8_1 = HEAP32[$0_1 + 4 >> 2];
       $0_1 = HEAP32[$0_1 >> 2];
       while (1) {
        if (($6_1 & 65535) >>> 0 >= ($1_1 & 65535) >>> 0) {
         break block5
        }
        $7_1 = 1;
        $6_1 = $6_1 + 1 | 0;
        if (!(FUNCTION_TABLE[HEAP32[$8_1 + 16 >> 2]]($0_1, $10_1) | 0)) {
         continue
        }
        break;
       };
       break block6;
      }
      $1_1 = $0_1;
      $0_1 = HEAP32[$1_1 + 12 >> 2];
      $8_1 = HEAP32[$1_1 + 8 >> 2];
      HEAP32[$1_1 + 8 >> 2] = $8_1 & -1612709888 | 536870960;
      $7_1 = 1;
      $12_1 = HEAP32[$1_1 >> 2];
      $13_1 = HEAP32[$1_1 + 4 >> 2];
      if ($140($12_1, $13_1, $11_1, $2_1, $3_1)) {
       break block6
      }
      $6_1 = 0;
      $2_1 = $10_1 - $9_1 & 65535;
      while (1) {
       if ($2_1 >>> 0 <= ($6_1 & 65535) >>> 0) {
        break block7
       }
       $6_1 = $6_1 + 1 | 0;
       if (!(FUNCTION_TABLE[HEAP32[$13_1 + 16 >> 2]]($12_1, 48) | 0)) {
        continue
       }
       break;
      };
      break block6;
     }
     $7_1 = 1;
     if ($140($0_1, $8_1, $11_1, $2_1, $3_1)) {
      break block6
     }
     if (FUNCTION_TABLE[HEAP32[$8_1 + 12 >> 2]]($0_1, $4_1, $5_1) | 0) {
      break block6
     }
     $6_1 = 0;
     $1_1 = $9_1 - $1_1 & 65535;
     while (1) {
      $2_1 = $6_1 & 65535;
      $7_1 = $2_1 >>> 0 < $1_1 >>> 0;
      if ($1_1 >>> 0 <= $2_1 >>> 0) {
       break block6
      }
      $6_1 = $6_1 + 1 | 0;
      if (!(FUNCTION_TABLE[HEAP32[$8_1 + 16 >> 2]]($0_1, $10_1) | 0)) {
       continue
      }
      break;
     };
     break block6;
    }
    if (FUNCTION_TABLE[HEAP32[$13_1 + 12 >> 2]]($12_1, $4_1, $5_1) | 0) {
     break block6
    }
    HEAP32[$1_1 + 8 >> 2] = $8_1;
    HEAP32[$1_1 + 12 >> 2] = $0_1;
    return 0;
   }
   $7_1 = 1;
   $1_1 = HEAP32[$0_1 >> 2];
   $0_1 = HEAP32[$0_1 + 4 >> 2];
   if ($140($1_1, $0_1, $11_1, $2_1, $3_1)) {
    break block6
   }
   $7_1 = FUNCTION_TABLE[HEAP32[$0_1 + 12 >> 2]]($1_1, $4_1, $5_1) | 0;
  }
  return $7_1;
 }
 
 function $139($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0;
  block2 : {
   block : {
    $3_1 = $0_1 + 3 & -4;
    $7_1 = $3_1 - $0_1 | 0;
    if ($7_1 >>> 0 > $1_1 >>> 0) {
     break block
    }
    $9_1 = $1_1 - $7_1 | 0;
    $6_1 = $9_1 >>> 2 | 0;
    if (!$6_1) {
     break block
    }
    $1_1 = 0;
    if (($0_1 | 0) != ($3_1 | 0)) {
     $3_1 = $0_1 - $3_1 | 0;
     if ($3_1 >>> 0 <= 4294967292) {
      while (1) {
       $2_1 = $1_1;
       $1_1 = $0_1 + $4_1 | 0;
       $1_1 = ((($2_1 + (HEAP8[$1_1 | 0] > -65) | 0) + (HEAP8[$1_1 + 1 | 0] > -65) | 0) + (HEAP8[$1_1 + 2 | 0] > -65) | 0) + (HEAP8[$1_1 + 3 | 0] > -65) | 0;
       $4_1 = $4_1 + 4 | 0;
       if ($4_1) {
        continue
       }
       break;
      }
     }
     $2_1 = $0_1 + $4_1 | 0;
     while (1) {
      $1_1 = (HEAP8[$2_1 | 0] > -65) + $1_1 | 0;
      $2_1 = $2_1 + 1 | 0;
      $3_1 = $3_1 + 1 | 0;
      if ($3_1) {
       continue
      }
      break;
     };
    }
    $3_1 = $0_1 + $7_1 | 0;
    $0_1 = $9_1 & 3;
    block1 : {
     if (!$0_1) {
      break block1
     }
     $4_1 = ($9_1 & 2147483644) + $3_1 | 0;
     $5_1 = HEAP8[$4_1 | 0] > -65;
     if (($0_1 | 0) == 1) {
      break block1
     }
     $5_1 = (HEAP8[$4_1 + 1 | 0] > -65) + $5_1 | 0;
     if (($0_1 | 0) == 2) {
      break block1
     }
     $5_1 = (HEAP8[$4_1 + 2 | 0] > -65) + $5_1 | 0;
    }
    $4_1 = $1_1 + $5_1 | 0;
    while (1) {
     $0_1 = $3_1;
     if (!$6_1) {
      break block2
     }
     $5_1 = $6_1 >>> 0 >= 192 ? 192 : $6_1;
     $7_1 = $5_1 & 3;
     $3_1 = $5_1 << 2;
     $1_1 = $3_1 & 1008;
     block3 : {
      if (!$1_1) {
       $2_1 = 0;
       break block3;
      }
      $9_1 = $0_1 + $1_1 | 0;
      $2_1 = 0;
      $1_1 = $0_1;
      while (1) {
       $8_1 = $2_1;
       $2_1 = HEAP32[$1_1 >> 2];
       $8_1 = $8_1 + ((($2_1 ^ -1) >>> 7 | $2_1 >>> 6) & 16843009) | 0;
       $2_1 = HEAP32[$1_1 + 4 >> 2];
       $8_1 = $8_1 + ((($2_1 ^ -1) >>> 7 | $2_1 >>> 6) & 16843009) | 0;
       $2_1 = HEAP32[$1_1 + 8 >> 2];
       $8_1 = $8_1 + ((($2_1 ^ -1) >>> 7 | $2_1 >>> 6) & 16843009) | 0;
       $2_1 = HEAP32[$1_1 + 12 >> 2];
       $2_1 = $8_1 + ((($2_1 ^ -1) >>> 7 | $2_1 >>> 6) & 16843009) | 0;
       $1_1 = $1_1 + 16 | 0;
       if (($9_1 | 0) != ($1_1 | 0)) {
        continue
       }
       break;
      };
     }
     $6_1 = $6_1 - $5_1 | 0;
     $3_1 = $0_1 + $3_1 | 0;
     $4_1 = (Math_imul(($2_1 >>> 8 & 16711935) + ($2_1 & 16711935) | 0, 65537) >>> 16 | 0) + $4_1 | 0;
     if (!$7_1) {
      continue
     }
     break;
    };
    $1_1 = $0_1 + (($5_1 & 252) << 2) | 0;
    $0_1 = HEAP32[$1_1 >> 2];
    $0_1 = (($0_1 ^ -1) >>> 7 | $0_1 >>> 6) & 16843009;
    $2_1 = $0_1;
    block4 : {
     if (($7_1 | 0) == 1) {
      break block4
     }
     $0_1 = HEAP32[$1_1 + 4 >> 2];
     $0_1 = $2_1 + ((($0_1 ^ -1) >>> 7 | $0_1 >>> 6) & 16843009) | 0;
     $2_1 = $0_1;
     if (($7_1 | 0) == 2) {
      break block4
     }
     $1_1 = HEAP32[$1_1 + 8 >> 2];
     $2_1 = $0_1 + ((($1_1 ^ -1) >>> 7 | $1_1 >>> 6) & 16843009) | 0;
    }
    $0_1 = $2_1;
    $4_1 = (Math_imul(($0_1 >>> 8 & 459007) + ($0_1 & 16711935) | 0, 65537) >>> 16 | 0) + $4_1 | 0;
    break block2;
   }
   if (!$1_1) {
    return 0
   }
   $2_1 = $1_1 & 3;
   $3_1 = 0;
   if ($1_1 >>> 0 >= 4) {
    $6_1 = $1_1 & -4;
    while (1) {
     $1_1 = $0_1 + $3_1 | 0;
     $4_1 = ((((HEAP8[$1_1 | 0] > -65) + $4_1 | 0) + (HEAP8[$1_1 + 1 | 0] > -65) | 0) + (HEAP8[$1_1 + 2 | 0] > -65) | 0) + (HEAP8[$1_1 + 3 | 0] > -65) | 0;
     $3_1 = $3_1 + 4 | 0;
     if (($6_1 | 0) != ($3_1 | 0)) {
      continue
     }
     break;
    };
    if (!$2_1) {
     break block2
    }
   }
   $1_1 = $0_1 + $3_1 | 0;
   while (1) {
    $4_1 = (HEAP8[$1_1 | 0] > -65) + $4_1 | 0;
    $1_1 = $1_1 + 1 | 0;
    $2_1 = $2_1 - 1 | 0;
    if ($2_1) {
     continue
    }
    break;
   };
  }
  return $4_1;
 }
 
 function $140($0_1, $1_1, $2_1, $3_1, $4_1) {
  block : {
   if (($2_1 | 0) == -1) {
    break block
   }
   if (!(FUNCTION_TABLE[HEAP32[$1_1 + 16 >> 2]]($0_1, $2_1) | 0)) {
    break block
   }
   return 1;
  }
  if (!$3_1) {
   return 0
  }
  return FUNCTION_TABLE[HEAP32[$1_1 + 12 >> 2]]($0_1, $3_1, $4_1) | 0;
 }
 
 function $141($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0;
  $6_1 = global$0 - 16 | 0;
  global$0 = $6_1;
  block1 : {
   block : {
    $3_1 = HEAP32[$2_1 + 4 >> 2];
    if ($3_1) {
     if (FUNCTION_TABLE[HEAP32[$1_1 + 12 >> 2]]($0_1, HEAP32[$2_1 >> 2], $3_1) | 0) {
      break block
     }
    }
    $4_1 = HEAP32[$2_1 + 12 >> 2];
    $3_1 = 0;
    if (!$4_1) {
     break block1
    }
    $5_1 = HEAP32[$2_1 + 8 >> 2];
    $9_1 = $5_1 + Math_imul($4_1, 12) | 0;
    while (1) {
     block9 : {
      block6 : {
       block8 : {
        block7 : {
         block5 : {
          block3 : {
           switch (HEAPU16[$5_1 >> 1] - 1 | 0) {
           default:
            $2_1 = HEAP32[$5_1 + 4 >> 2];
            if ($2_1 >>> 0 < 65) {
             break block5
            }
            $3_1 = HEAP32[$1_1 + 12 >> 2];
            while (1) {
             if (FUNCTION_TABLE[$3_1 | 0]($0_1, 1060653, 64) | 0) {
              break block
             }
             $2_1 = $2_1 + -64 | 0;
             if ($2_1 >>> 0 > 64) {
              continue
             }
             break;
            };
            break block6;
           case 0:
            $3_1 = HEAPU16[$5_1 + 2 >> 1];
            HEAP8[$6_1 + 12 | 0] = 0;
            HEAP32[$6_1 + 8 >> 2] = 0;
            if ($3_1) {
             break block7
            }
            $2_1 = 1;
            break block8;
           case 1:
            break block3;
           };
          }
          if (!(FUNCTION_TABLE[HEAP32[$1_1 + 12 >> 2]]($0_1, HEAP32[$5_1 + 4 >> 2], HEAP32[$5_1 + 8 >> 2]) | 0)) {
           break block9
          }
          break block;
         }
         if ($2_1) {
          break block6
         }
         break block9;
        }
        $2_1 = (($3_1 + 393206 & $3_1 + 524188 ^ $3_1 + 916504 & $3_1 + 514288) >>> 17 | 0) + 1 | 0;
       }
       $7_1 = $2_1 - 1 | 0;
       $4_1 = $7_1 + ($6_1 + 8 | 0) | 0;
       $8_1 = ($3_1 >>> 0) / 10 | 0;
       HEAP8[$4_1 | 0] = $3_1 - Math_imul($8_1, 10) | 48;
       block10 : {
        if (!$7_1) {
         break block10
        }
        HEAP8[$4_1 - 1 | 0] = ($8_1 >>> 0) % 10 | 48;
        if (($2_1 | 0) == 2) {
         break block10
        }
        HEAP8[$4_1 - 2 | 0] = (($3_1 >>> 0) / 100 >>> 0) % 10 | 48;
        if (($2_1 | 0) == 3) {
         break block10
        }
        HEAP8[$4_1 - 3 | 0] = (($3_1 >>> 0) / 1e3 >>> 0) % 10 | 48;
        if (($2_1 | 0) == 4) {
         break block10
        }
        HEAP8[$4_1 - 4 | 0] = ($3_1 >>> 0) / 1e4 | 48;
        if (($2_1 | 0) == 5) {
         break block10
        }
        HEAP8[$4_1 - 5 | 0] = 48;
        if (($2_1 | 0) == 6) {
         break block10
        }
        HEAP8[$4_1 - 6 | 0] = 48;
        if (($2_1 | 0) == 7) {
         break block10
        }
        HEAP8[$4_1 - 7 | 0] = 48;
       }
       if (!(FUNCTION_TABLE[HEAP32[$1_1 + 12 >> 2]]($0_1, $6_1 + 8 | 0, $2_1) | 0)) {
        break block9
       }
       break block;
      }
      if (FUNCTION_TABLE[HEAP32[$1_1 + 12 >> 2]]($0_1, 1060653, $2_1) | 0) {
       break block
      }
     }
     $5_1 = $5_1 + 12 | 0;
     if (($9_1 | 0) != ($5_1 | 0)) {
      continue
     }
     break;
    };
    $3_1 = 0;
    break block1;
   }
   $3_1 = 1;
  }
  global$0 = $6_1 + 16 | 0;
  return $3_1;
 }
 
 function $142($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0;
  block9 : {
   block : {
    $7_1 = HEAP32[$0_1 + 8 >> 2];
    if (!($7_1 & 402653184)) {
     break block
    }
    block3 : {
     block4 : {
      block2 : {
       block1 : {
        if ($7_1 & 268435456) {
         $6_1 = HEAPU16[$0_1 + 14 >> 1];
         if ($6_1) {
          break block1
         }
         $2_1 = 0;
         break block2;
        }
        if ($2_1 >>> 0 >= 16) {
         $4_1 = $139($1_1, $2_1);
         break block3;
        }
        if (!$2_1) {
         break block3
        }
        $5_1 = $2_1 & 3;
        if ($2_1 >>> 0 >= 4) {
         $8_1 = $2_1 & 12;
         while (1) {
          $6_1 = $1_1 + $3_1 | 0;
          $4_1 = ((((HEAP8[$6_1 | 0] > -65) + $4_1 | 0) + (HEAP8[$6_1 + 1 | 0] > -65) | 0) + (HEAP8[$6_1 + 2 | 0] > -65) | 0) + (HEAP8[$6_1 + 3 | 0] > -65) | 0;
          $3_1 = $3_1 + 4 | 0;
          if (($8_1 | 0) != ($3_1 | 0)) {
           continue
          }
          break;
         };
         if (!$5_1) {
          break block3
         }
        }
        $3_1 = $1_1 + $3_1 | 0;
        while (1) {
         $4_1 = (HEAP8[$3_1 | 0] > -65) + $4_1 | 0;
         $3_1 = $3_1 + 1 | 0;
         $5_1 = $5_1 - 1 | 0;
         if ($5_1) {
          continue
         }
         break;
        };
        break block3;
       }
       $9_1 = $1_1 + $2_1 | 0;
       $2_1 = 0;
       $3_1 = $1_1;
       $5_1 = $6_1;
       while (1) {
        if (($3_1 | 0) == ($9_1 | 0)) {
         break block4
        }
        $4_1 = $3_1;
        $3_1 = $4_1 + 1 | 0;
        $8_1 = HEAP8[$4_1 | 0];
        block5 : {
         if (($8_1 | 0) >= 0) {
          break block5
         }
         $3_1 = $4_1 + 2 | 0;
         if ($8_1 >>> 0 < 4294967264) {
          break block5
         }
         $3_1 = $4_1 + ($8_1 >>> 0 > 4294967279 ? 4 : 3) | 0;
        }
        $2_1 = ($3_1 - $4_1 | 0) + $2_1 | 0;
        $5_1 = $5_1 - 1 | 0;
        if ($5_1) {
         continue
        }
        break;
       };
      }
      $5_1 = 0;
     }
     $4_1 = $6_1 - $5_1 | 0;
    }
    $3_1 = HEAPU16[$0_1 + 12 >> 1];
    if ($3_1 >>> 0 <= $4_1 >>> 0) {
     break block
    }
    $6_1 = $3_1 - $4_1 | 0;
    $4_1 = 0;
    $5_1 = 0;
    block8 : {
     block7 : {
      switch (($7_1 >>> 29 & 3) - 1 | 0) {
      case 0:
       $5_1 = $6_1;
       break block8;
      case 1:
       break block7;
      default:
       break block8;
      };
     }
     $5_1 = ($6_1 & 65534) >>> 1 | 0;
    }
    $8_1 = $7_1 & 2097151;
    $7_1 = HEAP32[$0_1 + 4 >> 2];
    $0_1 = HEAP32[$0_1 >> 2];
    while (1) {
     if (($4_1 & 65535) >>> 0 < ($5_1 & 65535) >>> 0) {
      $3_1 = 1;
      $4_1 = $4_1 + 1 | 0;
      if (!(FUNCTION_TABLE[HEAP32[$7_1 + 16 >> 2]]($0_1, $8_1) | 0)) {
       continue
      }
      break block9;
     }
     break;
    };
    $3_1 = 1;
    if (FUNCTION_TABLE[HEAP32[$7_1 + 12 >> 2]]($0_1, $1_1, $2_1) | 0) {
     break block9
    }
    $4_1 = 0;
    $1_1 = $6_1 - $5_1 & 65535;
    while (1) {
     $2_1 = $4_1 & 65535;
     $3_1 = $2_1 >>> 0 < $1_1 >>> 0;
     if ($1_1 >>> 0 <= $2_1 >>> 0) {
      break block9
     }
     $4_1 = $4_1 + 1 | 0;
     if (!(FUNCTION_TABLE[HEAP32[$7_1 + 16 >> 2]]($0_1, $8_1) | 0)) {
      continue
     }
     break;
    };
    break block9;
   }
   $3_1 = FUNCTION_TABLE[HEAP32[HEAP32[$0_1 + 4 >> 2] + 12 >> 2]](HEAP32[$0_1 >> 2], $1_1, $2_1) | 0;
  }
  return $3_1;
 }
 
 function $143($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0;
  $5_1 = global$0 - 16 | 0;
  global$0 = $5_1;
  $3_1 = 10;
  $8_1 = HEAP32[$0_1 >> 2];
  $0_1 = $8_1;
  if ($0_1 >>> 0 >= 1e3) {
   while (1) {
    $2_1 = ($5_1 + 6 | 0) + $3_1 | 0;
    $4_1 = $2_1 - 4 | 0;
    $6_1 = $0_1;
    $0_1 = ($0_1 >>> 0) / 1e4 | 0;
    $9_1 = $6_1 - Math_imul($0_1, 1e4) | 0;
    $10_1 = (($9_1 & 65535) >>> 0) / 100 | 0;
    $7_1 = $10_1 << 1;
    $7_1 = HEAPU8[$7_1 + 1060771 | 0] | HEAPU8[$7_1 + 1060772 | 0] << 8;
    HEAP8[$4_1 | 0] = $7_1;
    HEAP8[$4_1 + 1 | 0] = $7_1 >>> 8;
    $2_1 = $2_1 - 2 | 0;
    $4_1 = ($9_1 - Math_imul($10_1, 100) & 65535) << 1;
    $4_1 = HEAPU8[$4_1 + 1060771 | 0] | HEAPU8[$4_1 + 1060772 | 0] << 8;
    HEAP8[$2_1 | 0] = $4_1;
    HEAP8[$2_1 + 1 | 0] = $4_1 >>> 8;
    $3_1 = $3_1 - 4 | 0;
    if ($6_1 >>> 0 > 9999999) {
     continue
    }
    break;
   }
  }
  if ($0_1 >>> 0 > 9) {
   $3_1 = $3_1 - 2 | 0;
   $6_1 = $3_1 + ($5_1 + 6 | 0) | 0;
   $2_1 = $0_1;
   $0_1 = (($0_1 & 65535) >>> 0) / 100 | 0;
   $2_1 = ($2_1 - Math_imul($0_1, 100) & 65535) << 1;
   $2_1 = HEAPU8[$2_1 + 1060771 | 0] | HEAPU8[$2_1 + 1060772 | 0] << 8;
   HEAP8[$6_1 | 0] = $2_1;
   HEAP8[$6_1 + 1 | 0] = $2_1 >>> 8;
  }
  if (!($0_1 ? 0 : $8_1)) {
   $3_1 = $3_1 - 1 | 0;
   HEAP8[$3_1 + ($5_1 + 6 | 0) | 0] = HEAPU8[($0_1 << 1) + 1060772 | 0];
  }
  $0_1 = $138($1_1, 1, 1, 0, ($5_1 + 6 | 0) + $3_1 | 0, 10 - $3_1 | 0);
  global$0 = $5_1 + 16 | 0;
  return $0_1 | 0;
 }
 
 function $144($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  return FUNCTION_TABLE[HEAP32[HEAP32[$0_1 + 4 >> 2] + 12 >> 2]](HEAP32[$0_1 >> 2], $1_1) | 0;
 }
 
 function $145($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  return $133(HEAP32[$1_1 >> 2], HEAP32[$1_1 + 4 >> 2], HEAP32[$0_1 >> 2], HEAP32[$0_1 + 4 >> 2]) | 0;
 }
 
 function $146($0_1) {
  $132(1060972, 51, $0_1);
  wasm2js_trap();
 }
 
 function $147($0_1, $1_1, $2_1, $3_1, $4_1, $5_1, $6_1, $7_1, $8_1, $9_1, $10_1, $11_1) {
  var $12_1 = 0, $13_1 = 0, $14_1 = 0, $15_1 = 0;
  block2 : {
   block7 : {
    block3 : {
     block : {
      block1 : {
       block5 : {
        block4 : {
         if (($9_1 | 0) == ($11_1 | 0) & $8_1 >>> 0 > $10_1 >>> 0 | $9_1 >>> 0 > $11_1 >>> 0) {
          $12_1 = $9_1 - (($8_1 >>> 0 < $10_1 >>> 0) + $11_1 | 0) | 0;
          if (($11_1 | 0) == ($12_1 | 0) & $10_1 >>> 0 >= $8_1 - $10_1 >>> 0 | $11_1 >>> 0 > $12_1 >>> 0) {
           break block
          }
          $12_1 = $9_1 - (($6_1 >>> 0 > $8_1 >>> 0) + $7_1 | 0) | 0;
          if (($12_1 | 0) == ($7_1 | 0) & $8_1 - $6_1 >>> 0 > $6_1 >>> 0 | $7_1 >>> 0 < $12_1 >>> 0) {
           $12_1 = $6_1 << 1;
           $15_1 = $8_1 - $12_1 | 0;
           $13_1 = $9_1 - (($7_1 << 1 | $6_1 >>> 31) + ($8_1 >>> 0 < $12_1 >>> 0) | 0) | 0;
           $12_1 = $11_1 << 1 | $10_1 >>> 31;
           if (($13_1 | 0) == ($12_1 | 0) & $10_1 << 1 >>> 0 <= $15_1 >>> 0 | $12_1 >>> 0 < $13_1 >>> 0) {
            break block1
           }
          }
          if (($7_1 | 0) == ($11_1 | 0) & $6_1 >>> 0 <= $10_1 >>> 0 | $7_1 >>> 0 < $11_1 >>> 0) {
           break block2
          }
          $13_1 = $6_1 - $10_1 | 0;
          $12_1 = $8_1 - $13_1 | 0;
          $6_1 = $7_1 - (($6_1 >>> 0 < $10_1 >>> 0) + $11_1 | 0) | 0;
          $7_1 = $9_1 - ($6_1 + ($8_1 >>> 0 < $13_1 >>> 0) | 0) | 0;
          if (($7_1 | 0) == ($6_1 | 0) & $12_1 >>> 0 > $13_1 >>> 0 | $6_1 >>> 0 < $7_1 >>> 0) {
           break block2
          }
          if ($2_1 >>> 0 < $3_1 >>> 0) {
           break block3
          }
          $8_1 = $1_1 + $3_1 | 0;
          $6_1 = $1_1;
          while (1) {
           if (($3_1 | 0) == ($14_1 | 0)) {
            break block4
           }
           $14_1 = $14_1 + 1 | 0;
           $6_1 = $6_1 - 1 | 0;
           $7_1 = $6_1 + $3_1 | 0;
           if (HEAPU8[$7_1 | 0] == 57) {
            continue
           }
           break;
          };
          HEAP8[$7_1 | 0] = HEAPU8[$7_1 | 0] + 1;
          $5_1 = $14_1 - 1 | 0;
          if (!$5_1) {
           break block5
          }
          $160($7_1 + 1 | 0, 48, $5_1);
          break block5;
         }
         HEAP32[$0_1 >> 2] = 0;
         return;
        }
        block6 : {
         if (!$3_1) {
          $14_1 = 49;
          break block6;
         }
         HEAP8[$1_1 | 0] = 49;
         $14_1 = 48;
         $6_1 = $3_1 - 1 | 0;
         if (!$6_1) {
          break block6
         }
         $160($1_1 + 1 | 0, 48, $6_1);
        }
        $4_1 = $4_1 + 1 << 16 >> 16;
        if (($4_1 | 0) <= $5_1 << 16 >> 16) {
         break block5
        }
        if ($2_1 >>> 0 <= $3_1 >>> 0) {
         break block5
        }
        HEAP8[$8_1 | 0] = $14_1;
        $3_1 = $3_1 + 1 | 0;
       }
       if ($2_1 >>> 0 >= $3_1 >>> 0) {
        break block7
       }
       $134(0, $3_1, $2_1, 1063560);
       wasm2js_trap();
      }
      if ($2_1 >>> 0 >= $3_1 >>> 0) {
       break block7
      }
      $134(0, $3_1, $2_1, 1063592);
      wasm2js_trap();
     }
     HEAP32[$0_1 >> 2] = 0;
     return;
    }
    $134(0, $3_1, $2_1, 1063576);
    wasm2js_trap();
   }
   HEAP16[$0_1 + 8 >> 1] = $4_1;
   HEAP32[$0_1 + 4 >> 2] = $3_1;
   HEAP32[$0_1 >> 2] = $1_1;
   return;
  }
  HEAP32[$0_1 >> 2] = 0;
 }
 
 function $148($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0;
  block3 : {
   block1 : {
    block : {
     if ($1_1 >>> 0 >= 8) {
      $2_1 = $1_1 & 7;
      if (!$2_1) {
       break block
      }
      $7_1 = HEAP32[$0_1 + 160 >> 2];
      if ($7_1 >>> 0 > 40) {
       break block1
      }
      if (!$7_1) {
       HEAP32[$0_1 + 160 >> 2] = 0;
       break block;
      }
      $12_1 = $7_1 << 2;
      $3_1 = $12_1 - 4 | 0;
      $5_1 = ($3_1 >>> 2 | 0) + 1 | 0;
      $11_1 = $5_1 & 3;
      $9_1 = HEAP32[($2_1 << 2) + 1063364 >> 2] >>> $2_1 | 0;
      $2_1 = $0_1;
      block2 : {
       if ($3_1 >>> 0 >= 12) {
        $8_1 = $5_1 & 2147483644;
        while (1) {
         $10_1 = $2_1;
         $2_1 = __wasm_i64_mul(HEAP32[$2_1 >> 2], 0, $9_1, 0);
         $4_1 = i64toi32_i32$HIGH_BITS;
         $2_1 = $2_1 + $6_1 | 0;
         $4_1 = $2_1 >>> 0 < $6_1 >>> 0 ? $4_1 + 1 | 0 : $4_1;
         HEAP32[$10_1 >> 2] = $2_1;
         $2_1 = $10_1 + 4 | 0;
         $5_1 = $2_1;
         $2_1 = __wasm_i64_mul(HEAP32[$2_1 >> 2], 0, $9_1, 0) + $4_1 | 0;
         $3_1 = i64toi32_i32$HIGH_BITS;
         $3_1 = $2_1 >>> 0 < $4_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
         HEAP32[$5_1 >> 2] = $2_1;
         $2_1 = $10_1 + 8 | 0;
         $5_1 = $2_1;
         $4_1 = __wasm_i64_mul(HEAP32[$2_1 >> 2], 0, $9_1, 0) + $3_1 | 0;
         $2_1 = i64toi32_i32$HIGH_BITS;
         $2_1 = $4_1 >>> 0 < $3_1 >>> 0 ? $2_1 + 1 | 0 : $2_1;
         HEAP32[$5_1 >> 2] = $4_1;
         $4_1 = $10_1 + 12 | 0;
         $3_1 = $4_1;
         $4_1 = __wasm_i64_mul(HEAP32[$3_1 >> 2], 0, $9_1, 0) + $2_1 | 0;
         $5_1 = i64toi32_i32$HIGH_BITS;
         HEAP32[$3_1 >> 2] = $4_1;
         $6_1 = $4_1 >>> 0 < $2_1 >>> 0 ? $5_1 + 1 | 0 : $5_1;
         $2_1 = $10_1 + 16 | 0;
         $8_1 = $8_1 - 4 | 0;
         if ($8_1) {
          continue
         }
         break;
        };
        if (!$11_1) {
         break block2
        }
       }
       $8_1 = $11_1 << 2;
       while (1) {
        $3_1 = __wasm_i64_mul(HEAP32[$2_1 >> 2], 0, $9_1, 0);
        $4_1 = i64toi32_i32$HIGH_BITS;
        $3_1 = $3_1 + $6_1 | 0;
        $4_1 = $3_1 >>> 0 < $6_1 >>> 0 ? $4_1 + 1 | 0 : $4_1;
        HEAP32[$2_1 >> 2] = $3_1;
        $2_1 = $2_1 + 4 | 0;
        $6_1 = $4_1;
        $8_1 = $8_1 - 4 | 0;
        if ($8_1) {
         continue
        }
        break;
       };
      }
      if ($6_1) {
       if (($7_1 | 0) == 40) {
        break block3
       }
       HEAP32[$0_1 + $12_1 >> 2] = $6_1;
       $7_1 = $7_1 + 1 | 0;
      }
      HEAP32[$0_1 + 160 >> 2] = $7_1;
      break block;
     }
     $7_1 = HEAP32[$0_1 + 160 >> 2];
     if ($7_1 >>> 0 > 40) {
      break block1
     }
     if (!$7_1) {
      HEAP32[$0_1 + 160 >> 2] = 0;
      return;
     }
     $1_1 = HEAP32[($1_1 << 2) + 1063364 >> 2];
     $11_1 = $7_1 << 2;
     $3_1 = $11_1 - 4 | 0;
     $5_1 = ($3_1 >>> 2 | 0) + 1 | 0;
     $10_1 = $5_1 & 3;
     $2_1 = $0_1;
     block4 : {
      if ($3_1 >>> 0 >= 12) {
       $8_1 = $5_1 & 2147483644;
       while (1) {
        $9_1 = $2_1;
        $2_1 = __wasm_i64_mul(HEAP32[$2_1 >> 2], 0, $1_1, 0);
        $3_1 = i64toi32_i32$HIGH_BITS;
        $2_1 = $2_1 + $6_1 | 0;
        $3_1 = $2_1 >>> 0 < $6_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
        HEAP32[$9_1 >> 2] = $2_1;
        $2_1 = $9_1 + 4 | 0;
        $4_1 = $2_1;
        $5_1 = $3_1;
        $2_1 = __wasm_i64_mul(HEAP32[$2_1 >> 2], 0, $1_1, 0) + $3_1 | 0;
        $3_1 = i64toi32_i32$HIGH_BITS;
        $3_1 = $2_1 >>> 0 < $5_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
        HEAP32[$4_1 >> 2] = $2_1;
        $2_1 = $9_1 + 8 | 0;
        $4_1 = $2_1;
        $2_1 = __wasm_i64_mul(HEAP32[$2_1 >> 2], 0, $1_1, 0) + $3_1 | 0;
        $5_1 = i64toi32_i32$HIGH_BITS;
        $5_1 = $2_1 >>> 0 < $3_1 >>> 0 ? $5_1 + 1 | 0 : $5_1;
        HEAP32[$4_1 >> 2] = $2_1;
        $2_1 = $9_1 + 12 | 0;
        $3_1 = $2_1;
        $2_1 = __wasm_i64_mul(HEAP32[$2_1 >> 2], 0, $1_1, 0) + $5_1 | 0;
        $4_1 = i64toi32_i32$HIGH_BITS;
        HEAP32[$3_1 >> 2] = $2_1;
        $6_1 = $2_1 >>> 0 < $5_1 >>> 0 ? $4_1 + 1 | 0 : $4_1;
        $2_1 = $9_1 + 16 | 0;
        $8_1 = $8_1 - 4 | 0;
        if ($8_1) {
         continue
        }
        break;
       };
       if (!$10_1) {
        break block4
       }
      }
      $8_1 = $10_1 << 2;
      while (1) {
       $5_1 = __wasm_i64_mul(HEAP32[$2_1 >> 2], 0, $1_1, 0);
       $3_1 = i64toi32_i32$HIGH_BITS;
       $4_1 = $6_1 + $5_1 | 0;
       $3_1 = $4_1 >>> 0 < $6_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
       HEAP32[$2_1 >> 2] = $4_1;
       $2_1 = $2_1 + 4 | 0;
       $6_1 = $3_1;
       $8_1 = $8_1 - 4 | 0;
       if ($8_1) {
        continue
       }
       break;
      };
     }
     if ($6_1) {
      if (($7_1 | 0) == 40) {
       break block3
      }
      HEAP32[$0_1 + $11_1 >> 2] = $6_1;
      $7_1 = $7_1 + 1 | 0;
     }
     HEAP32[$0_1 + 160 >> 2] = $7_1;
     return;
    }
    block7 : {
     if ($1_1 & 8) {
      $7_1 = HEAP32[$0_1 + 160 >> 2];
      if ($7_1 >>> 0 > 40) {
       break block1
      }
      block5 : {
       if (!$7_1) {
        $7_1 = 0;
        break block5;
       }
       $10_1 = $7_1 << 2;
       $3_1 = $10_1 - 4 | 0;
       $5_1 = ($3_1 >>> 2 | 0) + 1 | 0;
       $9_1 = $5_1 & 3;
       $6_1 = 0;
       $2_1 = $0_1;
       block6 : {
        if ($3_1 >>> 0 >= 12) {
         $8_1 = $5_1 & 2147483644;
         while (1) {
          $5_1 = $2_1;
          $2_1 = __wasm_i64_mul(HEAP32[$2_1 >> 2], 0, 390625, 0);
          $3_1 = i64toi32_i32$HIGH_BITS;
          $2_1 = $2_1 + $6_1 | 0;
          $3_1 = $2_1 >>> 0 < $6_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
          HEAP32[$5_1 >> 2] = $2_1;
          $2_1 = $5_1 + 4 | 0;
          $6_1 = $2_1;
          $4_1 = __wasm_i64_mul(HEAP32[$2_1 >> 2], 0, 390625, 0) + $3_1 | 0;
          $2_1 = i64toi32_i32$HIGH_BITS;
          $2_1 = $4_1 >>> 0 < $3_1 >>> 0 ? $2_1 + 1 | 0 : $2_1;
          HEAP32[$6_1 >> 2] = $4_1;
          $4_1 = $5_1 + 8 | 0;
          $6_1 = $4_1;
          $4_1 = __wasm_i64_mul(HEAP32[$4_1 >> 2], 0, 390625, 0) + $2_1 | 0;
          $3_1 = i64toi32_i32$HIGH_BITS;
          $3_1 = $4_1 >>> 0 < $2_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
          HEAP32[$6_1 >> 2] = $4_1;
          $2_1 = $5_1 + 12 | 0;
          $6_1 = $2_1;
          $2_1 = __wasm_i64_mul(HEAP32[$2_1 >> 2], 0, 390625, 0) + $3_1 | 0;
          $4_1 = i64toi32_i32$HIGH_BITS;
          HEAP32[$6_1 >> 2] = $2_1;
          $6_1 = $2_1 >>> 0 < $3_1 >>> 0 ? $4_1 + 1 | 0 : $4_1;
          $2_1 = $5_1 + 16 | 0;
          $8_1 = $8_1 - 4 | 0;
          if ($8_1) {
           continue
          }
          break;
         };
         if (!$9_1) {
          break block6
         }
        }
        $8_1 = $9_1 << 2;
        while (1) {
         $5_1 = __wasm_i64_mul(HEAP32[$2_1 >> 2], 0, 390625, 0);
         $3_1 = i64toi32_i32$HIGH_BITS;
         $4_1 = $6_1 + $5_1 | 0;
         $3_1 = $4_1 >>> 0 < $6_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
         HEAP32[$2_1 >> 2] = $4_1;
         $2_1 = $2_1 + 4 | 0;
         $6_1 = $3_1;
         $8_1 = $8_1 - 4 | 0;
         if ($8_1) {
          continue
         }
         break;
        };
       }
       if (!$6_1) {
        break block5
       }
       if (($7_1 | 0) == 40) {
        break block7
       }
       HEAP32[$0_1 + $10_1 >> 2] = $6_1;
       $7_1 = $7_1 + 1 | 0;
      }
      HEAP32[$0_1 + 160 >> 2] = $7_1;
     }
     if ($1_1 & 16) {
      $136($0_1, 1063404, 2)
     }
     if ($1_1 & 32) {
      $136($0_1, 1063412, 3)
     }
     if ($1_1 & 64) {
      $136($0_1, 1063424, 5)
     }
     if ($1_1 & 128) {
      $136($0_1, 1063444, 10)
     }
     if ($1_1 & 256) {
      $136($0_1, 1063484, 19)
     }
     $137($0_1, $1_1);
     return;
    }
    break block3;
   }
   $134(0, $7_1, 40, 1060608);
   wasm2js_trap();
  }
  $135(40, 40, 1060608);
  wasm2js_trap();
 }
 
 function $149($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0;
  $5_1 = global$0 - 16 | 0;
  global$0 = $5_1;
  $3_1 = 10;
  $8_1 = HEAP32[$0_1 >> 2];
  $0_1 = $8_1 >> 31;
  $0_1 = ($0_1 ^ $8_1) - $0_1 | 0;
  if ($0_1 >>> 0 >= 1e3) {
   while (1) {
    $2_1 = ($5_1 + 6 | 0) + $3_1 | 0;
    $4_1 = $2_1 - 4 | 0;
    $6_1 = $0_1;
    $0_1 = ($0_1 >>> 0) / 1e4 | 0;
    $9_1 = $6_1 - Math_imul($0_1, 1e4) | 0;
    $10_1 = (($9_1 & 65535) >>> 0) / 100 | 0;
    $7_1 = $10_1 << 1;
    $7_1 = HEAPU8[$7_1 + 1060771 | 0] | HEAPU8[$7_1 + 1060772 | 0] << 8;
    HEAP8[$4_1 | 0] = $7_1;
    HEAP8[$4_1 + 1 | 0] = $7_1 >>> 8;
    $2_1 = $2_1 - 2 | 0;
    $4_1 = ($9_1 - Math_imul($10_1, 100) & 65535) << 1;
    $4_1 = HEAPU8[$4_1 + 1060771 | 0] | HEAPU8[$4_1 + 1060772 | 0] << 8;
    HEAP8[$2_1 | 0] = $4_1;
    HEAP8[$2_1 + 1 | 0] = $4_1 >>> 8;
    $3_1 = $3_1 - 4 | 0;
    if ($6_1 >>> 0 > 9999999) {
     continue
    }
    break;
   }
  }
  if ($0_1 >>> 0 > 9) {
   $3_1 = $3_1 - 2 | 0;
   $6_1 = $3_1 + ($5_1 + 6 | 0) | 0;
   $2_1 = $0_1;
   $0_1 = (($0_1 & 65535) >>> 0) / 100 | 0;
   $2_1 = ($2_1 - Math_imul($0_1, 100) & 65535) << 1;
   $2_1 = HEAPU8[$2_1 + 1060771 | 0] | HEAPU8[$2_1 + 1060772 | 0] << 8;
   HEAP8[$6_1 | 0] = $2_1;
   HEAP8[$6_1 + 1 | 0] = $2_1 >>> 8;
  }
  if (!($0_1 ? 0 : $8_1)) {
   $3_1 = $3_1 - 1 | 0;
   HEAP8[$3_1 + ($5_1 + 6 | 0) | 0] = HEAPU8[($0_1 << 1) + 1060772 | 0];
  }
  $0_1 = $138($1_1, ($8_1 ^ -1) >>> 31 | 0, 1, 0, ($5_1 + 6 | 0) + $3_1 | 0, 10 - $3_1 | 0);
  global$0 = $5_1 + 16 | 0;
  return $0_1 | 0;
 }
 
 function $150($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0, $14_1 = 0;
  $6_1 = global$0 - 16 | 0;
  global$0 = $6_1;
  $4_1 = HEAP32[$0_1 >> 2];
  block1 : {
   block : {
    $0_1 = HEAP32[$1_1 + 8 >> 2];
    if (!($0_1 & 33554432)) {
     if ($0_1 & 67108864) {
      break block
     }
     $7_1 = global$0 - 32 | 0;
     global$0 = $7_1;
     $0_1 = 20;
     $2_1 = HEAP32[$4_1 + 4 >> 2];
     $14_1 = $2_1;
     $9_1 = HEAP32[$4_1 >> 2];
     $3_1 = $9_1;
     if (!$2_1 & $3_1 >>> 0 >= 1e3 | $2_1) {
      while (1) {
       $10_1 = ($7_1 + 12 | 0) + $0_1 | 0;
       $8_1 = $10_1 - 4 | 0;
       $4_1 = $3_1;
       $11_1 = $2_1;
       $3_1 = _ZN17compiler_builtins3int4udiv10divmod_u6417h6026910b5ed08e40E($3_1, $2_1, 1e4);
       $2_1 = i64toi32_i32$HIGH_BITS;
       $12_1 = $4_1 - __wasm_i64_mul($3_1, $2_1, 1e4, 0) | 0;
       $13_1 = (($12_1 & 65535) >>> 0) / 100 | 0;
       $5_1 = $13_1 << 1;
       $5_1 = HEAPU8[$5_1 + 1060771 | 0] | HEAPU8[$5_1 + 1060772 | 0] << 8;
       HEAP8[$8_1 | 0] = $5_1;
       HEAP8[$8_1 + 1 | 0] = $5_1 >>> 8;
       $8_1 = $10_1 - 2 | 0;
       $5_1 = ($12_1 - Math_imul($13_1, 100) & 65535) << 1;
       $5_1 = HEAPU8[$5_1 + 1060771 | 0] | HEAPU8[$5_1 + 1060772 | 0] << 8;
       HEAP8[$8_1 | 0] = $5_1;
       HEAP8[$8_1 + 1 | 0] = $5_1 >>> 8;
       $0_1 = $0_1 - 4 | 0;
       if (!$11_1 & $4_1 >>> 0 > 9999999 | $11_1) {
        continue
       }
       break;
      }
     }
     if (!$2_1 & $3_1 >>> 0 > 9 | $2_1) {
      $0_1 = $0_1 - 2 | 0;
      $4_1 = $0_1 + ($7_1 + 12 | 0) | 0;
      $2_1 = $3_1;
      $3_1 = (($3_1 & 65535) >>> 0) / 100 | 0;
      $2_1 = ($2_1 - Math_imul($3_1, 100) & 65535) << 1;
      $2_1 = HEAPU8[$2_1 + 1060771 | 0] | HEAPU8[$2_1 + 1060772 | 0] << 8;
      HEAP8[$4_1 | 0] = $2_1;
      HEAP8[$4_1 + 1 | 0] = $2_1 >>> 8;
      $2_1 = 0;
     }
     if (!(!($2_1 | $3_1) & ($14_1 | $9_1) != 0)) {
      $0_1 = $0_1 - 1 | 0;
      HEAP8[$0_1 + ($7_1 + 12 | 0) | 0] = HEAPU8[($3_1 << 1) + 1060772 | 0];
     }
     $0_1 = $138($1_1, 1, 1, 0, ($7_1 + 12 | 0) + $0_1 | 0, 20 - $0_1 | 0);
     global$0 = $7_1 + 32 | 0;
     break block1;
    }
    $3_1 = HEAP32[$4_1 >> 2];
    $2_1 = HEAP32[$4_1 + 4 >> 2];
    $0_1 = 0;
    while (1) {
     HEAP8[($0_1 + $6_1 | 0) + 15 | 0] = HEAPU8[($3_1 & 15) + 1060349 | 0];
     $0_1 = $0_1 - 1 | 0;
     $4_1 = $2_1;
     $2_1 = $2_1 >>> 4 | 0;
     $3_1 = ($4_1 & 15) << 28 | $3_1 >>> 4;
     if ($2_1 | $3_1) {
      continue
     }
     break;
    };
    $0_1 = $138($1_1, 1, 1063608, 2, ($0_1 + $6_1 | 0) + 16 | 0, 0 - $0_1 | 0);
    break block1;
   }
   $3_1 = HEAP32[$4_1 >> 2];
   $2_1 = HEAP32[$4_1 + 4 >> 2];
   $0_1 = 0;
   while (1) {
    HEAP8[($0_1 + $6_1 | 0) + 15 | 0] = HEAPU8[($3_1 & 15) + 1063610 | 0];
    $0_1 = $0_1 - 1 | 0;
    $4_1 = $2_1;
    $2_1 = $2_1 >>> 4 | 0;
    $3_1 = ($4_1 & 15) << 28 | $3_1 >>> 4;
    if ($2_1 | $3_1) {
     continue
    }
    break;
   };
   $0_1 = $138($1_1, 1, 1063608, 2, ($0_1 + $6_1 | 0) + 16 | 0, 0 - $0_1 | 0);
  }
  global$0 = $6_1 + 16 | 0;
  return $0_1 | 0;
 }
 
 function $151($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0, $14_1 = 0, $15_1 = 0, $16_1 = 0, $17_1 = 0, $18_1 = 0, $19_1 = 0, $20_1 = 0, $21_1 = 0, $22_1 = 0, $23_1 = 0, $24_1 = 0, $25_1 = 0, $26_1 = 0, $27_1 = 0, $28_1 = 0, $29_1 = 0, $30_1 = Math_fround(0), $31_1 = Math_fround(0), $32_1 = 0, $33_1 = 0, $34_1 = 0, $35_1 = 0, $36_1 = 0, $37_1 = 0, $38_1 = 0, $39_1 = 0, $40_1 = 0, $41_1 = 0, $42_1 = 0, $43_1 = 0, wasm2js_i32$0 = 0, wasm2js_i32$1 = 0;
  $7_1 = HEAP32[$1_1 + 8 >> 2];
  $3_1 = $7_1 & 2097152;
  $2_1 = HEAP32[$0_1 >> 2];
  if (!($7_1 & 268435456)) {
   block : {
    $30_1 = HEAPF32[$0_1 >> 2];
    $31_1 = Math_fround(Math_abs($30_1));
    if ($31_1 >= Math_fround(10000000272564224.0)) {
     break block
    }
    if ($30_1 != Math_fround(0.0) & $31_1 < Math_fround(9.999999747378752e-05)) {
     break block
    }
    $4_1 = ($3_1 | 0) != 0;
    $7_1 = global$0 - 128 | 0;
    global$0 = $7_1;
    $0_1 = $2_1;
    $15_1 = $0_1 & 8388607;
    $9_1 = $0_1 >>> 23 & 255;
    $3_1 = $9_1 ? $15_1 | 8388608 : $0_1 << 1 & 16777214;
    $12_1 = $3_1 & 1;
    $2_1 = 2;
    block5 : {
     block4 : {
      block3 : {
       block2 : {
        block1 : {
         $16_1 = !$15_1;
         $17_1 = $15_1 ? 3 : 2;
         $15_1 = $0_1 & 2139095040;
         switch ((($15_1 | 0) == 2139095040 ? $16_1 : $15_1 ? 4 : $17_1) - 1 | 0) {
         case 0:
          break block1;
         case 1:
          break block2;
         case 2:
          break block3;
         case 3:
          break block4;
         default:
          break block5;
         };
        }
        $2_1 = 3;
        break block5;
       }
       $2_1 = 4;
       break block5;
      }
      $6_1 = $9_1 - 150 | 0;
      $2_1 = !$12_1;
      $11_1 = 1;
      break block5;
     }
     $2_1 = $3_1 >>> 31 | 0;
     $6_1 = ($3_1 | 0) == 8388608;
     $3_1 = $6_1 ? 33554432 : $3_1 << 1;
     $13_1 = $6_1 ? 0 : $2_1;
     $11_1 = $6_1 ? 2 : 1;
     $2_1 = !$12_1;
     $6_1 = $9_1 + ($6_1 ? -152 : -151) | 0;
    }
    HEAP16[$7_1 + 120 >> 1] = $6_1;
    HEAP32[$7_1 + 112 >> 2] = $11_1;
    HEAP32[$7_1 + 116 >> 2] = 0;
    HEAP32[$7_1 + 104 >> 2] = 1;
    HEAP32[$7_1 + 108 >> 2] = 0;
    HEAP32[$7_1 + 96 >> 2] = $3_1;
    HEAP32[$7_1 + 100 >> 2] = $13_1;
    HEAP8[$7_1 + 122 | 0] = $2_1;
    block11 : {
     block10 : {
      block9 : {
       block8 : {
        block7 : {
         block6 : {
          if (($2_1 & 255) >>> 0 <= 1) {
           $130($7_1 + 32 | 0, $7_1 + 96 | 0, $7_1 + 15 | 0);
           $2_1 = ($0_1 | 0) < 0;
           $3_1 = $2_1 ? 1060463 : 1;
           $2_1 = $2_1 ? 1060463 : 1060464;
           $0_1 = $0_1 >>> 31 | 0;
           if (!HEAP32[$7_1 + 32 >> 2]) {
            break block6
           }
           HEAP32[$7_1 + 88 >> 2] = HEAP32[$7_1 + 40 >> 2];
           $6_1 = HEAP32[$7_1 + 36 >> 2];
           HEAP32[$7_1 + 80 >> 2] = HEAP32[$7_1 + 32 >> 2];
           HEAP32[$7_1 + 84 >> 2] = $6_1;
           break block7;
          }
          $3_1 = $2_1 - 2 & 255;
          if (!$3_1) {
           break block8
          }
          $2_1 = 1;
          $6_1 = ($0_1 | 0) < 0;
          $6_1 = $4_1 ? ($6_1 ? 1060463 : 1060464) : $6_1 ? 1060463 : 1;
          $4_1 = $4_1 | $0_1 >>> 31;
          if (($3_1 | 0) != 2) {
           break block9
          }
          HEAP16[$7_1 + 32 >> 1] = 2;
          break block10;
         }
         $131($7_1 + 80 | 0, $7_1 + 96 | 0, $7_1 + 15 | 0);
        }
        $6_1 = $4_1 ? $2_1 : $3_1;
        $4_1 = $0_1 | $4_1;
        $128($7_1, HEAP32[$7_1 + 80 >> 2], HEAP32[$7_1 + 84 >> 2], HEAPU16[$7_1 + 88 >> 1], 1, $7_1 + 32 | 0);
        $2_1 = HEAP32[$7_1 + 4 >> 2];
        $0_1 = HEAP32[$7_1 >> 2];
        break block11;
       }
       HEAP32[$7_1 + 40 >> 2] = 3;
       HEAP32[$7_1 + 36 >> 2] = 1060465;
       HEAP16[$7_1 + 32 >> 1] = 2;
       $6_1 = 1;
       $4_1 = 0;
       $2_1 = 1;
       $0_1 = $7_1 + 32 | 0;
       break block11;
      }
      HEAP32[$7_1 + 40 >> 2] = 3;
      HEAP32[$7_1 + 36 >> 2] = 1060468;
      HEAP16[$7_1 + 32 >> 1] = 2;
      $0_1 = $7_1 + 32 | 0;
      break block11;
     }
     HEAP32[$7_1 + 48 >> 2] = 1;
     HEAP16[$7_1 + 44 >> 1] = 0;
     $2_1 = 2;
     HEAP32[$7_1 + 40 >> 2] = 2;
     HEAP32[$7_1 + 36 >> 2] = 1060472;
     $0_1 = $7_1 + 32 | 0;
    }
    HEAP32[$7_1 + 92 >> 2] = $2_1;
    HEAP32[$7_1 + 88 >> 2] = $0_1;
    HEAP32[$7_1 + 84 >> 2] = $4_1;
    HEAP32[$7_1 + 80 >> 2] = $6_1;
    $0_1 = $129($1_1, $7_1 + 80 | 0);
    global$0 = $7_1 + 128 | 0;
    return $0_1 | 0;
   }
   $15_1 = ($3_1 | 0) != 0;
   $7_1 = global$0 - 160 | 0;
   global$0 = $7_1;
   $0_1 = $2_1;
   $6_1 = $0_1 & 8388607;
   $9_1 = $0_1 >>> 23 & 255;
   $3_1 = $9_1 ? $6_1 | 8388608 : $0_1 << 1 & 16777214;
   $12_1 = $3_1 & 1;
   $2_1 = 2;
   block16 : {
    block15 : {
     block14 : {
      block13 : {
       block12 : {
        $16_1 = !$6_1;
        $17_1 = $6_1 ? 3 : 2;
        $6_1 = $0_1 & 2139095040;
        switch ((($6_1 | 0) == 2139095040 ? $16_1 : $6_1 ? 4 : $17_1) - 1 | 0) {
        case 0:
         break block12;
        case 1:
         break block13;
        case 2:
         break block14;
        case 3:
         break block15;
        default:
         break block16;
        };
       }
       $2_1 = 3;
       break block16;
      }
      $2_1 = 4;
      break block16;
     }
     $4_1 = $9_1 - 150 | 0;
     $2_1 = !$12_1;
     $11_1 = 1;
     break block16;
    }
    $2_1 = $3_1 >>> 31 | 0;
    $4_1 = ($3_1 | 0) == 8388608;
    $3_1 = $4_1 ? 33554432 : $3_1 << 1;
    $13_1 = $4_1 ? 0 : $2_1;
    $11_1 = $4_1 ? 2 : 1;
    $2_1 = !$12_1;
    $4_1 = $9_1 + ($4_1 ? -152 : -151) | 0;
   }
   HEAP16[$7_1 + 136 >> 1] = $4_1;
   HEAP32[$7_1 + 128 >> 2] = $11_1;
   HEAP32[$7_1 + 132 >> 2] = 0;
   HEAP32[$7_1 + 120 >> 2] = 1;
   HEAP32[$7_1 + 124 >> 2] = 0;
   HEAP32[$7_1 + 112 >> 2] = $3_1;
   HEAP32[$7_1 + 116 >> 2] = $13_1;
   HEAP8[$7_1 + 138 | 0] = $2_1;
   block21 : {
    block24 : {
     block23 : {
      block22 : {
       block20 : {
        block19 : {
         block18 : {
          block17 : {
           if ($2_1 >>> 0 <= 1) {
            $130($7_1 + 96 | 0, $7_1 + 112 | 0, $7_1 + 7 | 0);
            if (!HEAP32[$7_1 + 96 >> 2]) {
             break block17
            }
            HEAP32[$7_1 + 152 >> 2] = HEAP32[$7_1 + 104 >> 2];
            $2_1 = HEAP32[$7_1 + 100 >> 2];
            HEAP32[$7_1 + 144 >> 2] = HEAP32[$7_1 + 96 >> 2];
            HEAP32[$7_1 + 148 >> 2] = $2_1;
            break block18;
           }
           $6_1 = $2_1 - 2 & 255;
           if (!$6_1) {
            break block19
           }
           $2_1 = 1;
           $3_1 = ($0_1 | 0) < 0;
           $3_1 = $15_1 ? ($3_1 ? 1060463 : 1060464) : $3_1 ? 1060463 : 1;
           $4_1 = $15_1 | $0_1 >>> 31;
           if (($6_1 | 0) == 2) {
            break block20
           }
           HEAP32[$7_1 + 32 >> 2] = 3;
           HEAP32[$7_1 + 28 >> 2] = 1060468;
           HEAP16[$7_1 + 24 >> 1] = 2;
           break block21;
          }
          $131($7_1 + 144 | 0, $7_1 + 112 | 0, $7_1 + 7 | 0);
         }
         $3_1 = HEAP32[$7_1 + 148 >> 2];
         if (!$3_1) {
          break block22
         }
         $2_1 = HEAP32[$7_1 + 144 >> 2];
         if (HEAPU8[$2_1 | 0] <= 48) {
          break block23
         }
         $4_1 = ($0_1 | 0) < 0;
         $11_1 = $4_1 ? 1060463 : 1;
         $4_1 = $4_1 ? 1060463 : 1060464;
         $9_1 = $0_1 >>> 31 | 0;
         $0_1 = HEAP16[$7_1 + 152 >> 1];
         HEAP32[$7_1 + 32 >> 2] = 1;
         HEAP32[$7_1 + 28 >> 2] = $2_1;
         HEAP16[$7_1 + 24 >> 1] = 2;
         $3_1 = $3_1 - 1 | 0;
         if (!$3_1) {
          $6_1 = $7_1 + 36 | 0;
          $2_1 = 3;
          break block24;
         }
         $6_1 = $7_1 + 60 | 0;
         HEAP32[$7_1 + 56 >> 2] = $3_1;
         HEAP16[$7_1 + 48 >> 1] = 2;
         HEAP32[$7_1 + 40 >> 2] = 1060971;
         HEAP16[$7_1 + 36 >> 1] = 2;
         HEAP32[$7_1 + 44 >> 2] = 1;
         HEAP32[$7_1 + 52 >> 2] = $2_1 + 1;
         $2_1 = 5;
         break block24;
        }
        HEAP32[$7_1 + 32 >> 2] = 3;
        HEAP32[$7_1 + 28 >> 2] = 1060465;
        HEAP16[$7_1 + 24 >> 1] = 2;
        $3_1 = 1;
        $4_1 = 0;
        $2_1 = 1;
        break block21;
       }
       HEAP32[$7_1 + 32 >> 2] = 3;
       HEAP16[$7_1 + 24 >> 1] = 2;
       HEAP32[$7_1 + 28 >> 2] = 1060474;
       break block21;
      }
      $127(1061054, 33, 1061168);
      wasm2js_trap();
     }
     $127(1061104, 31, 1061184);
     wasm2js_trap();
    }
    $3_1 = $15_1 ? $4_1 : $11_1;
    $4_1 = $9_1 | $15_1;
    HEAP16[$6_1 + 12 >> 1] = 1;
    HEAP16[$6_1 >> 1] = 2;
    $11_1 = ($0_1 | 0) <= 0;
    HEAP32[$6_1 + 8 >> 2] = $11_1 ? 2 : 1;
    HEAP32[$6_1 + 4 >> 2] = $11_1 ? 1061202 : 1061200;
    $11_1 = $0_1 - 1 | 0;
    $0_1 = $11_1 >> 31;
    HEAP16[$6_1 + 14 >> 1] = ($0_1 ^ $11_1) - $0_1;
   }
   HEAP32[$7_1 + 108 >> 2] = $2_1;
   HEAP32[$7_1 + 100 >> 2] = $4_1;
   HEAP32[$7_1 + 96 >> 2] = $3_1;
   HEAP32[$7_1 + 104 >> 2] = $7_1 + 24;
   $0_1 = $129($1_1, $7_1 + 96 | 0);
   global$0 = $7_1 + 160 | 0;
   return $0_1 | 0;
  }
  $29_1 = ($3_1 | 0) != 0;
  $36_1 = $1_1;
  $24_1 = HEAPU16[$1_1 + 14 >> 1];
  $1_1 = 0;
  $10_1 = global$0 - 1136 | 0;
  global$0 = $10_1;
  $4_1 = $2_1 & 8388607;
  $6_1 = $2_1 >>> 23 & 255;
  $3_1 = $6_1 ? $4_1 | 8388608 : $2_1 << 1 & 16777214;
  $7_1 = $3_1 & 1;
  $0_1 = 2;
  block29 : {
   block28 : {
    block27 : {
     block26 : {
      block25 : {
       $9_1 = !$4_1;
       $12_1 = $4_1 ? 3 : 2;
       $4_1 = $2_1 & 2139095040;
       switch ((($4_1 | 0) == 2139095040 ? $9_1 : $4_1 ? 4 : $12_1) - 1 | 0) {
       case 0:
        break block25;
       case 1:
        break block26;
       case 2:
        break block27;
       case 3:
        break block28;
       default:
        break block29;
       };
      }
      $0_1 = 3;
      break block29;
     }
     $0_1 = 4;
     break block29;
    }
    $1_1 = $6_1 - 150 | 0;
    $0_1 = !$7_1;
    $11_1 = 1;
    break block29;
   }
   $0_1 = $3_1 >>> 31 | 0;
   $1_1 = ($3_1 | 0) == 8388608;
   $3_1 = $1_1 ? 33554432 : $3_1 << 1;
   $13_1 = $1_1 ? 0 : $0_1;
   $11_1 = $1_1 ? 2 : 1;
   $0_1 = !$7_1;
   $1_1 = $6_1 + ($1_1 ? -152 : -151) | 0;
  }
  HEAP16[$10_1 + 1128 >> 1] = $1_1;
  HEAP32[$10_1 + 1120 >> 2] = $11_1;
  HEAP32[$10_1 + 1124 >> 2] = 0;
  HEAP32[$10_1 + 1112 >> 2] = 1;
  HEAP32[$10_1 + 1116 >> 2] = 0;
  HEAP32[$10_1 + 1104 >> 2] = $3_1;
  HEAP32[$10_1 + 1108 >> 2] = $13_1;
  HEAP8[$10_1 + 1130 | 0] = $0_1;
  block33 : {
   block30 : {
    if (($0_1 & 255) >>> 0 <= 1) {
     $0_1 = $1_1 << 16 >> 16;
     $0_1 = Math_imul(($0_1 | 0) < 0 ? -12 : 5, $0_1);
     if ($0_1 >>> 0 < 16064) {
      break block30
     }
     $127(1060480, 37, 1060520);
     wasm2js_trap();
    }
    block32 : {
     block31 : {
      $3_1 = $0_1 - 2 & 255;
      if ($3_1) {
       $0_1 = 1;
       $1_1 = ($2_1 | 0) < 0;
       $1_1 = $29_1 ? ($1_1 ? 1060463 : 1060464) : $1_1 ? 1060463 : 1;
       $2_1 = $2_1 >>> 31 | $29_1;
       if (($3_1 | 0) != 2) {
        break block31
       }
       HEAP16[$10_1 + 1040 >> 1] = 2;
       if ($24_1) {
        break block32
       }
       HEAP32[$10_1 + 1048 >> 2] = 1;
       HEAP32[$10_1 + 1044 >> 2] = 1060471;
       $3_1 = $10_1 + 1040 | 0;
       break block33;
      }
      HEAP32[$10_1 + 1048 >> 2] = 3;
      HEAP32[$10_1 + 1044 >> 2] = 1060465;
      HEAP16[$10_1 + 1040 >> 1] = 2;
      $1_1 = 1;
      $2_1 = 0;
      $0_1 = 1;
      $3_1 = $10_1 + 1040 | 0;
      break block33;
     }
     HEAP32[$10_1 + 1048 >> 2] = 3;
     HEAP32[$10_1 + 1044 >> 2] = 1060468;
     HEAP16[$10_1 + 1040 >> 1] = 2;
     $3_1 = $10_1 + 1040 | 0;
     break block33;
    }
    HEAP32[$10_1 + 1056 >> 2] = $24_1;
    HEAP16[$10_1 + 1052 >> 1] = 0;
    $0_1 = 2;
    HEAP32[$10_1 + 1048 >> 2] = 2;
    HEAP32[$10_1 + 1044 >> 2] = 1060472;
    $3_1 = $10_1 + 1040 | 0;
    break block33;
   }
   $1_1 = ($2_1 | 0) < 0;
   $37_1 = $1_1 ? 1060463 : 1;
   $38_1 = $1_1 ? 1060463 : 1060464;
   $39_1 = $2_1 >>> 31 | 0;
   $12_1 = $10_1 + 1040 | 0;
   $16_1 = $10_1 + 16 | 0;
   $7_1 = ($0_1 >>> 4 | 0) + 21 | 0;
   $9_1 = $24_1 << 16 >> 16 < 0 ? -32768 : 0 - $24_1 | 0;
   $5_1 = global$0 - 16 | 0;
   global$0 = $5_1;
   block43 : {
    block37 : {
     block39 : {
      block38 : {
       block36 : {
        block35 : {
         block34 : {
          $0_1 = $10_1 + 1104 | 0;
          $2_1 = HEAP32[$0_1 >> 2];
          $1_1 = HEAP32[$0_1 + 4 >> 2];
          if ($2_1 | $1_1) {
           if (($1_1 | 0) == 536870912 | $1_1 >>> 0 > 536870912) {
            break block34
           }
           if (!$7_1) {
            break block35
           }
           $4_1 = HEAPU16[$0_1 + 24 >> 1];
           $0_1 = Math_clz32($1_1);
           $3_1 = ($0_1 | 0) == 32 ? Math_clz32($2_1) + 32 | 0 : $0_1;
           $6_1 = $4_1 - $3_1 | 0;
           $0_1 = (Math_imul(-96 - $6_1 << 16 >> 16, 80) + 86960 | 0) / 2126 | 0;
           if ($0_1 >>> 0 > 80) {
            break block36
           }
           $4_1 = $0_1 << 4;
           $0_1 = $4_1;
           $11_1 = HEAP32[$0_1 + 1061208 >> 2];
           $13_1 = HEAP32[$0_1 + 1061212 >> 2];
           $0_1 = $3_1 & 31;
           if (($3_1 & 63) >>> 0 >= 32) {
            $1_1 = $2_1 << $0_1;
            $0_1 = 0;
           } else {
            $1_1 = (1 << $0_1) - 1 & $2_1 >>> 32 - $0_1 | $1_1 << $0_1;
            $0_1 = $2_1 << $0_1;
           }
           $155($5_1, $11_1, $13_1, $0_1, $1_1);
           $1_1 = HEAP32[$5_1 + 4 >> 2] >>> 31 | 0;
           $0_1 = $1_1 + HEAP32[$5_1 + 8 >> 2] | 0;
           $2_1 = HEAP32[$5_1 + 12 >> 2];
           $1_1 = $0_1 >>> 0 < $1_1 >>> 0 ? $2_1 + 1 | 0 : $2_1;
           $19_1 = $1_1;
           $11_1 = $0_1;
           $8_1 = -64 - ($6_1 + HEAPU16[$4_1 + 1061216 >> 1] | 0) | 0;
           $0_1 = $8_1 & 31;
           if (($8_1 & 63) >>> 0 >= 32) {
            $0_1 = $1_1 >>> $0_1 | 0
           } else {
            $0_1 = ((1 << $0_1) - 1 & $1_1) << 32 - $0_1 | $11_1 >>> $0_1
           }
           $17_1 = HEAPU16[$4_1 + 1061218 >> 1];
           $1_1 = $8_1 & 31;
           if (($8_1 & 63) >>> 0 >= 32) {
            $1_1 = 1 << $1_1;
            $2_1 = 0;
           } else {
            $2_1 = 1 << $1_1;
            $1_1 = $2_1 - 1 & 1 >>> 32 - $1_1;
           }
           $18_1 = $2_1;
           $2_1 = $1_1;
           $27_1 = $1_1 - !$18_1 | 0;
           $1_1 = $19_1 & $27_1;
           $13_1 = $1_1;
           $28_1 = $18_1 - 1 | 0;
           $3_1 = $11_1 & $28_1;
           if (!($1_1 | $3_1)) {
            if ($7_1 >>> 0 > 10) {
             break block37
            }
            if (HEAPU32[($7_1 << 2) + 1063360 >> 2] > $0_1 >>> 0) {
             break block37
            }
           }
           $15_1 = $8_1 & 63;
           if ($0_1 >>> 0 >= 1e4) {
            if ($0_1 >>> 0 < 1e6) {
             break block38
            }
            if ($0_1 >>> 0 >= 1e8) {
             $1_1 = $0_1 >>> 0 < 1e9;
             $6_1 = $1_1 ? 8 : 9;
             $4_1 = $1_1 ? 1e8 : 1e9;
             break block39;
            }
            $1_1 = $0_1 >>> 0 < 1e7;
            $6_1 = $1_1 ? 6 : 7;
            $4_1 = $1_1 ? 1e6 : 1e7;
            break block39;
           }
           if ($0_1 >>> 0 >= 100) {
            $1_1 = $0_1 >>> 0 < 1e3;
            $6_1 = $1_1 ? 2 : 3;
            $4_1 = $1_1 ? 100 : 1e3;
            break block39;
           }
           $6_1 = $0_1 >>> 0 > 9;
           $4_1 = $6_1 ? 10 : 1;
           break block39;
          }
          $127(1062504, 28, 1062532);
          wasm2js_trap();
         }
         $127(1062548, 36, 1062584);
         wasm2js_trap();
        }
        $127(1061054, 33, 1062600);
        wasm2js_trap();
       }
       $135($0_1, 81, 1062616);
       wasm2js_trap();
      }
      $1_1 = $0_1 >>> 0 < 1e5;
      $6_1 = $1_1 ? 4 : 5;
      $4_1 = $1_1 ? 1e4 : 1e5;
     }
     block44 : {
      block41 : {
       block40 : {
        block42 : {
         $17_1 = ($6_1 - $17_1 | 0) + 1 << 16 >> 16;
         $1_1 = $9_1 << 16 >> 16;
         if (($17_1 | 0) > ($1_1 | 0)) {
          $11_1 = $8_1 & 65535;
          $8_1 = $7_1 >>> 0 > $17_1 - $1_1 >>> 0 ? $17_1 - $9_1 << 16 >> 16 : $7_1;
          $19_1 = $8_1 - 1 | 0;
          $1_1 = 0;
          while (1) {
           if (($1_1 | 0) == ($7_1 | 0)) {
            break block40
           }
           $25_1 = ($0_1 >>> 0) / ($4_1 >>> 0) | 0;
           $0_1 = $0_1 - Math_imul($25_1, $4_1) | 0;
           HEAP8[$1_1 + $16_1 | 0] = $25_1 + 48;
           if (($1_1 | 0) == ($19_1 | 0)) {
            break block41
           }
           if (($1_1 | 0) == ($6_1 | 0)) {
            break block42
           }
           $1_1 = $1_1 + 1 | 0;
           $25_1 = $4_1 >>> 0 < 10;
           $4_1 = ($4_1 >>> 0) / 10 | 0;
           if (!$25_1) {
            continue
           }
           break;
          };
          $146(1062632);
          wasm2js_trap();
         }
         $0_1 = $15_1 & 31;
         $3_1 = _ZN17compiler_builtins3int4udiv10divmod_u6417h6026910b5ed08e40E($11_1, $19_1, 10);
         $11_1 = i64toi32_i32$HIGH_BITS;
         if ($15_1 >>> 0 >= 32) {
          $1_1 = $4_1 << $0_1;
          $0_1 = 0;
         } else {
          $1_1 = (1 << $0_1) - 1 & $4_1 >>> 32 - $0_1;
          $0_1 = $4_1 << $0_1;
         }
         $147($12_1, $16_1, $7_1, 0, $17_1, $9_1, $3_1, $11_1, $0_1, $1_1, $18_1, $2_1);
         break block43;
        }
        $1_1 = $1_1 + 1 | 0;
        $19_1 = $11_1 - 1 & 63;
        $11_1 = 1;
        $0_1 = 0;
        while (1) {
         $4_1 = $19_1 & 31;
         if ($19_1 >>> 0 >= 32) {
          $6_1 = 0;
          $4_1 = $0_1 >>> $4_1 | 0;
         } else {
          $6_1 = $0_1 >>> $4_1 | 0;
          $4_1 = ((1 << $4_1) - 1 & $0_1) << 32 - $4_1 | $11_1 >>> $4_1;
         }
         if ($4_1 | $6_1) {
          HEAP32[$12_1 >> 2] = 0;
          break block43;
         }
         if ($1_1 >>> 0 >= $7_1 >>> 0) {
          break block44
         }
         $3_1 = __wasm_i64_mul($3_1, $13_1, 10, 0);
         $6_1 = i64toi32_i32$HIGH_BITS;
         $4_1 = $15_1 & 31;
         $13_1 = $1_1 + $16_1 | 0;
         if ($15_1 >>> 0 >= 32) {
          $4_1 = $6_1 >>> $4_1 | 0
         } else {
          $4_1 = ((1 << $4_1) - 1 & $6_1) << 32 - $4_1 | $3_1 >>> $4_1
         }
         HEAP8[$13_1 | 0] = $4_1 + 48;
         $11_1 = __wasm_i64_mul($11_1, $0_1, 10, 0);
         $0_1 = i64toi32_i32$HIGH_BITS;
         $3_1 = $3_1 & $28_1;
         $13_1 = $6_1 & $27_1;
         $1_1 = $1_1 + 1 | 0;
         if (($8_1 | 0) != ($1_1 | 0)) {
          continue
         }
         break;
        };
        $147($12_1, $16_1, $7_1, $8_1, $17_1, $9_1, $3_1, $13_1, $18_1, $2_1, $11_1, $0_1);
        break block43;
       }
       $135($7_1, $7_1, 1062648);
       wasm2js_trap();
      }
      $1_1 = $0_1;
      $11_1 = $15_1 & 31;
      $6_1 = $11_1;
      if ($15_1 >>> 0 >= 32) {
       $0_1 = $0_1 << $6_1;
       $1_1 = 0;
      } else {
       $0_1 = (1 << $6_1) - 1 & $1_1 >>> 32 - $6_1;
       $1_1 = $1_1 << $6_1;
      }
      $1_1 = $1_1 + $3_1 | 0;
      $0_1 = $0_1 + $13_1 | 0;
      $3_1 = $1_1 >>> 0 < $3_1 >>> 0 ? $0_1 + 1 | 0 : $0_1;
      if ($15_1 >>> 0 >= 32) {
       $6_1 = $4_1 << $11_1;
       $0_1 = 0;
      } else {
       $6_1 = (1 << $11_1) - 1 & $4_1 >>> 32 - $11_1;
       $0_1 = $4_1 << $11_1;
      }
      $147($12_1, $16_1, $7_1, $8_1, $17_1, $9_1, $1_1, $3_1, $0_1, $6_1, $18_1, $2_1);
      break block43;
     }
     $135($1_1, $7_1, 1062664);
     wasm2js_trap();
    }
    HEAP32[$12_1 >> 2] = 0;
   }
   global$0 = $5_1 + 16 | 0;
   $19_1 = $9_1 << 16 >> 16;
   block45 : {
    if (HEAP32[$10_1 + 1040 >> 2]) {
     HEAP32[$10_1 + 1096 >> 2] = HEAP32[$10_1 + 1048 >> 2];
     $0_1 = HEAP32[$10_1 + 1044 >> 2];
     HEAP32[$10_1 + 1088 >> 2] = HEAP32[$10_1 + 1040 >> 2];
     HEAP32[$10_1 + 1092 >> 2] = $0_1;
     break block45;
    }
    $17_1 = $10_1 + 1088 | 0;
    $15_1 = $10_1 + 16 | 0;
    $8_1 = global$0 - 832 | 0;
    global$0 = $8_1;
    block105 : {
     block76 : {
      block72 : {
       block70 : {
        block64 : {
         block61 : {
          block55 : {
           block92 : {
            block69 : {
             block90 : {
              block56 : {
               block49 : {
                block48 : {
                 block47 : {
                  block46 : {
                   $1_1 = $10_1 + 1104 | 0;
                   $0_1 = $1_1;
                   $2_1 = HEAP32[$0_1 >> 2];
                   $0_1 = HEAP32[$0_1 + 4 >> 2];
                   if ($2_1 | $0_1) {
                    $6_1 = HEAP32[$1_1 + 8 >> 2];
                    $3_1 = HEAP32[$1_1 + 12 >> 2];
                    if (!($6_1 | $3_1)) {
                     break block46
                    }
                    $11_1 = HEAP32[$1_1 + 16 >> 2];
                    $4_1 = HEAP32[$1_1 + 20 >> 2];
                    if (!($11_1 | $4_1)) {
                     break block47
                    }
                    $9_1 = $0_1 ^ -1;
                    if (($9_1 | 0) == ($4_1 | 0) & ($2_1 ^ -1) >>> 0 < $11_1 >>> 0 | $4_1 >>> 0 > $9_1 >>> 0) {
                     break block48
                    }
                    if (($0_1 | 0) == ($3_1 | 0) & $2_1 >>> 0 < $6_1 >>> 0 | $0_1 >>> 0 < $3_1 >>> 0) {
                     break block49
                    }
                    $1_1 = HEAP16[$1_1 + 24 >> 1];
                    HEAP32[$8_1 + 12 >> 2] = $2_1;
                    HEAP32[$8_1 + 16 >> 2] = $0_1;
                    HEAP32[$8_1 + 172 >> 2] = $0_1 ? 2 : 1;
                    $160($8_1 + 20 | 0, 0, 152);
                    $160($8_1 + 180 | 0, 0, 156);
                    HEAP32[$8_1 + 176 >> 2] = 1;
                    HEAP32[$8_1 + 336 >> 2] = 1;
                    $0_1 = Math_clz32($0_1 - !$2_1 | 0);
                    $0_1 = ($0_1 | 0) == 32 ? Math_clz32($2_1 - 1 | 0) + 32 | 0 : $0_1;
                    $0_1 = __wasm_i64_mul($1_1 - $0_1 | 0, ($1_1 >> 31) - ($0_1 >>> 0 > $1_1 >>> 0) | 0, 1292913986, 0);
                    $2_1 = i64toi32_i32$HIGH_BITS + 19 | 0;
                    $0_1 = $0_1 + 1142116480 >>> 0 < 1142116480 ? $2_1 + 1 | 0 : $2_1;
                    $18_1 = $0_1 << 16 >> 16;
                    block50 : {
                     if (($1_1 | 0) >= 0) {
                      $137($8_1 + 12 | 0, $1_1);
                      break block50;
                     }
                     $137($8_1 + 176 | 0, 0 - $1_1 << 16 >> 16);
                    }
                    block51 : {
                     if (($18_1 | 0) < 0) {
                      $148($8_1 + 12 | 0, 0 - $18_1 & 65535);
                      break block51;
                     }
                     $148($8_1 + 176 | 0, $0_1 & 32767);
                    }
                    $159($8_1 + 668 | 0, $8_1 + 176 | 0, 164);
                    $6_1 = $7_1;
                    if ($7_1 >>> 0 >= 10) {
                     $1_1 = $8_1 + 660 | 0;
                     while (1) {
                      block52 : {
                       block54 : {
                        block53 : {
                         $5_1 = HEAP32[$8_1 + 828 >> 2];
                         if ($5_1 >>> 0 <= 40) {
                          if (!$5_1) {
                           break block52
                          }
                          $0_1 = $5_1 << 2;
                          $2_1 = $0_1 - 4 | 0;
                          if ($2_1) {
                           break block53
                          }
                          $3_1 = 0;
                          $0_1 = $0_1 + ($8_1 + 668 | 0) | 0;
                          break block54;
                         }
                         break block55;
                        }
                        $2_1 = ($2_1 >>> 2 | 0) + 1 | 0;
                        $11_1 = $2_1 & 1;
                        $5_1 = $0_1 + $1_1 | 0;
                        $4_1 = $2_1 & 2147483646;
                        $3_1 = 0;
                        while (1) {
                         $0_1 = $5_1 + 4 | 0;
                         $9_1 = $0_1;
                         $0_1 = HEAP32[$0_1 >> 2];
                         $2_1 = _ZN17compiler_builtins3int4udiv10divmod_u6417h6026910b5ed08e40E($0_1, $3_1, 1e9);
                         HEAP32[$9_1 >> 2] = $2_1;
                         $3_1 = HEAP32[$5_1 >> 2];
                         $0_1 = _ZN17compiler_builtins3int4udiv10divmod_u6417h6026910b5ed08e40E($3_1, $0_1 - __wasm_i64_mul($2_1, i64toi32_i32$HIGH_BITS, 1e9, 0) | 0, 1e9);
                         HEAP32[$5_1 >> 2] = $0_1;
                         $3_1 = $3_1 - __wasm_i64_mul($0_1, i64toi32_i32$HIGH_BITS, 1e9, 0) | 0;
                         $5_1 = $5_1 - 8 | 0;
                         $4_1 = $4_1 - 2 | 0;
                         if ($4_1) {
                          continue
                         }
                         break;
                        };
                        if (!$11_1) {
                         break block52
                        }
                        $0_1 = $5_1 + 8 | 0;
                       }
                       $0_1 = $0_1 - 4 | 0;
                       $2_1 = _ZN17compiler_builtins3int4udiv10divmod_u6417h6026910b5ed08e40E(HEAP32[$0_1 >> 2], $3_1, 1e9);
                       HEAP32[$0_1 >> 2] = $2_1;
                      }
                      $6_1 = $6_1 - 9 | 0;
                      if ($6_1 >>> 0 > 9) {
                       continue
                      }
                      break;
                     };
                    }
                    $0_1 = HEAP32[($6_1 << 2) + 1063364 >> 2] << 1;
                    if (!$0_1) {
                     break block56
                    }
                    block57 : {
                     block60 : {
                      block59 : {
                       block58 : {
                        $5_1 = HEAP32[$8_1 + 828 >> 2];
                        if ($5_1 >>> 0 <= 40) {
                         $1_1 = 0;
                         if (!$5_1) {
                          break block57
                         }
                         $1_1 = $5_1 << 2;
                         $2_1 = $1_1 - 4 | 0;
                         if ($2_1) {
                          break block58
                         }
                         $11_1 = 0;
                         $1_1 = $1_1 + ($8_1 + 668 | 0) | 0;
                         break block59;
                        }
                        break block55;
                       }
                       $2_1 = ($2_1 >>> 2 | 0) + 1 | 0;
                       $3_1 = $2_1 & 1;
                       $4_1 = $2_1 & 2147483646;
                       $5_1 = ($1_1 + $8_1 | 0) + 660 | 0;
                       $11_1 = 0;
                       while (1) {
                        $1_1 = $5_1 + 4 | 0;
                        $9_1 = $1_1;
                        $1_1 = HEAP32[$1_1 >> 2];
                        $2_1 = _ZN17compiler_builtins3int4udiv10divmod_u6417h6026910b5ed08e40E($1_1, $11_1, $0_1);
                        HEAP32[$9_1 >> 2] = $2_1;
                        $6_1 = HEAP32[$5_1 >> 2];
                        $1_1 = _ZN17compiler_builtins3int4udiv10divmod_u6417h6026910b5ed08e40E($6_1, $1_1 - __wasm_i64_mul($0_1, 0, $2_1, i64toi32_i32$HIGH_BITS) | 0, $0_1);
                        HEAP32[$5_1 >> 2] = $1_1;
                        $11_1 = $6_1 - __wasm_i64_mul($0_1, 0, $1_1, i64toi32_i32$HIGH_BITS) | 0;
                        $5_1 = $5_1 - 8 | 0;
                        $4_1 = $4_1 - 2 | 0;
                        if ($4_1) {
                         continue
                        }
                        break;
                       };
                       if (!$3_1) {
                        break block60
                       }
                       $1_1 = $5_1 + 8 | 0;
                      }
                      $1_1 = $1_1 - 4 | 0;
                      (wasm2js_i32$0 = $1_1, wasm2js_i32$1 = _ZN17compiler_builtins3int4udiv10divmod_u6417h6026910b5ed08e40E(HEAP32[$1_1 >> 2], $11_1, $0_1)), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
                     }
                     $1_1 = HEAP32[$8_1 + 828 >> 2];
                    }
                    $0_1 = $1_1;
                    $2_1 = HEAP32[$8_1 + 172 >> 2];
                    $0_1 = $0_1 >>> 0 < $2_1 >>> 0 ? $2_1 : $0_1;
                    if ($0_1 >>> 0 > 40) {
                     break block61
                    }
                    block62 : {
                     if (!$0_1) {
                      $0_1 = 0;
                      break block62;
                     }
                     $6_1 = 0;
                     block63 : {
                      if (($0_1 | 0) != 1) {
                       $11_1 = $0_1 & 1;
                       $9_1 = $0_1 & 62;
                       $5_1 = $8_1 + 668 | 0;
                       $4_1 = $8_1 + 12 | 0;
                       while (1) {
                        $12_1 = HEAP32[$4_1 >> 2];
                        $1_1 = $12_1 + HEAP32[$5_1 >> 2] | 0;
                        $6_1 = $1_1 + ($6_1 & 1) | 0;
                        HEAP32[$5_1 >> 2] = $6_1;
                        $16_1 = HEAP32[$4_1 + 4 >> 2];
                        $13_1 = $5_1 + 4 | 0;
                        $3_1 = $16_1 + HEAP32[$13_1 >> 2] | 0;
                        $1_1 = $3_1 + ($1_1 >>> 0 < $12_1 >>> 0 | $1_1 >>> 0 > $6_1 >>> 0) | 0;
                        HEAP32[$13_1 >> 2] = $1_1;
                        $6_1 = $3_1 >>> 0 < $16_1 >>> 0 | $1_1 >>> 0 < $3_1 >>> 0;
                        $4_1 = $4_1 + 8 | 0;
                        $5_1 = $5_1 + 8 | 0;
                        $14_1 = $14_1 + 2 | 0;
                        if (($9_1 | 0) != ($14_1 | 0)) {
                         continue
                        }
                        break;
                       };
                       if (!$11_1) {
                        break block63
                       }
                      }
                      $1_1 = $14_1 << 2;
                      $3_1 = $1_1 + ($8_1 + 668 | 0) | 0;
                      $9_1 = $3_1;
                      $4_1 = HEAP32[$1_1 + ($8_1 + 12 | 0) >> 2];
                      $1_1 = $4_1 + HEAP32[$3_1 >> 2] | 0;
                      $3_1 = $1_1 + $6_1 | 0;
                      HEAP32[$9_1 >> 2] = $3_1;
                      $6_1 = $1_1 >>> 0 < $4_1 >>> 0 | $1_1 >>> 0 > $3_1 >>> 0;
                     }
                     if (!$6_1) {
                      break block62
                     }
                     if (($0_1 | 0) == 40) {
                      break block64
                     }
                     HEAP32[($8_1 + 668 | 0) + ($0_1 << 2) >> 2] = 1;
                     $0_1 = $0_1 + 1 | 0;
                    }
                    HEAP32[$8_1 + 828 >> 2] = $0_1;
                    $11_1 = HEAP32[$8_1 + 336 >> 2];
                    $5_1 = $0_1 >>> 0 < $11_1 >>> 0 ? $11_1 : $0_1;
                    if ($5_1 >>> 0 >= 41) {
                     break block55
                    }
                    $5_1 = $5_1 << 2;
                    $0_1 = $8_1 + 664 | 0;
                    block66 : {
                     block65 : {
                      while (1) {
                       if (!$5_1) {
                        break block65
                       }
                       $1_1 = HEAP32[$0_1 + $5_1 >> 2];
                       $5_1 = $5_1 - 4 | 0;
                       $3_1 = HEAP32[$5_1 + ($8_1 + 176 | 0) >> 2];
                       if (($1_1 | 0) == ($3_1 | 0)) {
                        continue
                       }
                       break;
                      };
                      if ($1_1 >>> 0 >= $3_1 >>> 0) {
                       break block65
                      }
                      if (!$2_1) {
                       $2_1 = 0;
                       HEAP32[$8_1 + 172 >> 2] = 0;
                       break block66;
                      }
                      $9_1 = $2_1 << 2;
                      $1_1 = $9_1 - 4 | 0;
                      $3_1 = ($1_1 >>> 2 | 0) + 1 | 0;
                      $0_1 = $3_1 & 3;
                      block68 : {
                       block67 : {
                        if ($1_1 >>> 0 < 12) {
                         $3_1 = 0;
                         $5_1 = $8_1 + 12 | 0;
                         break block67;
                        }
                        $4_1 = $3_1 & 2147483644;
                        $3_1 = 0;
                        $5_1 = $8_1 + 12 | 0;
                        while (1) {
                         $1_1 = __wasm_i64_mul(HEAP32[$5_1 >> 2], 0, 10, 0);
                         $6_1 = i64toi32_i32$HIGH_BITS;
                         $12_1 = $3_1;
                         $3_1 = $1_1 + $3_1 | 0;
                         $1_1 = $12_1 >>> 0 > $3_1 >>> 0 ? $6_1 + 1 | 0 : $6_1;
                         HEAP32[$5_1 >> 2] = $3_1;
                         $3_1 = $5_1 + 4 | 0;
                         $12_1 = $3_1;
                         $3_1 = __wasm_i64_mul(HEAP32[$3_1 >> 2], 0, 10, 0) + $1_1 | 0;
                         $6_1 = i64toi32_i32$HIGH_BITS;
                         HEAP32[$12_1 >> 2] = $3_1;
                         $12_1 = $5_1 + 8 | 0;
                         $6_1 = $1_1 >>> 0 > $3_1 >>> 0 ? $6_1 + 1 | 0 : $6_1;
                         $1_1 = __wasm_i64_mul(HEAP32[$12_1 >> 2], 0, 10, 0) + $6_1 | 0;
                         $3_1 = i64toi32_i32$HIGH_BITS;
                         HEAP32[$12_1 >> 2] = $1_1;
                         $12_1 = $5_1 + 12 | 0;
                         $1_1 = $1_1 >>> 0 < $6_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
                         $3_1 = __wasm_i64_mul(HEAP32[$12_1 >> 2], 0, 10, 0) + $1_1 | 0;
                         HEAP32[$12_1 >> 2] = $3_1;
                         $6_1 = i64toi32_i32$HIGH_BITS;
                         $3_1 = $1_1 >>> 0 > $3_1 >>> 0 ? $6_1 + 1 | 0 : $6_1;
                         $5_1 = $5_1 + 16 | 0;
                         $4_1 = $4_1 - 4 | 0;
                         if ($4_1) {
                          continue
                         }
                         break;
                        };
                        if (!$0_1) {
                         break block68
                        }
                       }
                       $4_1 = $0_1 << 2;
                       while (1) {
                        $0_1 = __wasm_i64_mul(HEAP32[$5_1 >> 2], 0, 10, 0);
                        $1_1 = i64toi32_i32$HIGH_BITS;
                        $0_1 = $0_1 + $3_1 | 0;
                        $3_1 = $0_1 >>> 0 < $3_1 >>> 0 ? $1_1 + 1 | 0 : $1_1;
                        HEAP32[$5_1 >> 2] = $0_1;
                        $5_1 = $5_1 + 4 | 0;
                        $4_1 = $4_1 - 4 | 0;
                        if ($4_1) {
                         continue
                        }
                        break;
                       };
                      }
                      if ($3_1) {
                       if (($2_1 | 0) == 40) {
                        break block64
                       }
                       HEAP32[$9_1 + ($8_1 + 12 | 0) >> 2] = $3_1;
                       $2_1 = $2_1 + 1 | 0;
                      }
                      HEAP32[$8_1 + 172 >> 2] = $2_1;
                      break block66;
                     }
                     $18_1 = $18_1 + 1 | 0;
                    }
                    $12_1 = 0;
                    $6_1 = 1;
                    $1_1 = $18_1 << 16 >> 16;
                    $32_1 = ($1_1 | 0) < ($19_1 | 0);
                    if ($32_1) {
                     $0_1 = 0;
                     break block69;
                    }
                    $0_1 = 0;
                    $9_1 = $7_1 >>> 0 > $1_1 - $19_1 >>> 0 ? $18_1 - $19_1 << 16 >> 16 : $7_1;
                    if (!$9_1) {
                     break block69
                    }
                    $1_1 = $8_1 + 340 | 0;
                    $0_1 = $8_1 + 176 | 0;
                    $159($1_1, $0_1, 164);
                    $27_1 = $137($1_1, 1);
                    $1_1 = $8_1 + 504 | 0;
                    $159($1_1, $0_1, 164);
                    $28_1 = $137($1_1, 2);
                    $1_1 = $8_1 + 668 | 0;
                    $159($1_1, $0_1, 164);
                    $40_1 = $8_1 + 172 | 0;
                    $41_1 = $8_1 + 336 | 0;
                    $42_1 = $8_1 + 500 | 0;
                    $43_1 = $8_1 + 664 | 0;
                    $25_1 = $137($1_1, 3);
                    $33_1 = HEAP32[$27_1 + 160 >> 2];
                    $34_1 = HEAP32[$28_1 + 160 >> 2];
                    $35_1 = HEAP32[$25_1 + 160 >> 2];
                    $16_1 = 0;
                    $2_1 = HEAP32[$8_1 + 172 >> 2];
                    block71 : {
                     block86 : {
                      while (1) {
                       $3_1 = $16_1;
                       if ($2_1 >>> 0 >= 41) {
                        break block70
                       }
                       $16_1 = $3_1 + 1 | 0;
                       $0_1 = $2_1 << 2;
                       $5_1 = 0;
                       while (1) {
                        if (($0_1 | 0) == ($5_1 | 0)) {
                         break block71
                        }
                        $1_1 = ($8_1 + 12 | 0) + $5_1 | 0;
                        $5_1 = $5_1 + 4 | 0;
                        if (!HEAP32[$1_1 >> 2]) {
                         continue
                        }
                        break;
                       };
                       $1_1 = $2_1 >>> 0 < $35_1 >>> 0 ? $35_1 : $2_1;
                       if ($1_1 >>> 0 >= 41) {
                        break block72
                       }
                       $5_1 = $1_1 << 2;
                       block74 : {
                        block73 : {
                         while (1) {
                          if (!$5_1) {
                           break block73
                          }
                          $0_1 = $5_1 + $43_1 | 0;
                          $5_1 = $5_1 - 4 | 0;
                          $4_1 = HEAP32[$5_1 + ($8_1 + 12 | 0) >> 2];
                          $0_1 = HEAP32[$0_1 >> 2];
                          if (($4_1 | 0) == ($0_1 | 0)) {
                           continue
                          }
                          break;
                         };
                         $13_1 = 0;
                         if ($0_1 >>> 0 > $4_1 >>> 0) {
                          break block74
                         }
                        }
                        $6_1 = 1;
                        $14_1 = 0;
                        block75 : {
                         if (($1_1 | 0) != 1) {
                          $13_1 = $1_1 & 1;
                          $26_1 = $1_1 & 62;
                          $5_1 = $8_1 + 12 | 0;
                          $4_1 = $8_1 + 668 | 0;
                          while (1) {
                           $22_1 = HEAP32[$5_1 >> 2];
                           $0_1 = $22_1 + (HEAP32[$4_1 >> 2] ^ -1) | 0;
                           $6_1 = $0_1 + ($6_1 & 1) | 0;
                           HEAP32[$5_1 >> 2] = $6_1;
                           $20_1 = $5_1 + 4 | 0;
                           $21_1 = HEAP32[$20_1 >> 2];
                           $2_1 = $21_1 + (HEAP32[$4_1 + 4 >> 2] ^ -1) | 0;
                           $0_1 = $2_1 + ($0_1 >>> 0 < $22_1 >>> 0 | $0_1 >>> 0 > $6_1 >>> 0) | 0;
                           HEAP32[$20_1 >> 2] = $0_1;
                           $6_1 = $2_1 >>> 0 < $21_1 >>> 0 | $0_1 >>> 0 < $2_1 >>> 0;
                           $4_1 = $4_1 + 8 | 0;
                           $5_1 = $5_1 + 8 | 0;
                           $14_1 = $14_1 + 2 | 0;
                           if (($26_1 | 0) != ($14_1 | 0)) {
                            continue
                           }
                           break;
                          };
                          if (!$13_1) {
                           break block75
                          }
                         }
                         $2_1 = $14_1 << 2;
                         $4_1 = $2_1 + ($8_1 + 12 | 0) | 0;
                         $0_1 = HEAP32[$4_1 >> 2];
                         $13_1 = $4_1;
                         $2_1 = $0_1 + (HEAP32[$2_1 + $25_1 >> 2] ^ -1) | 0;
                         $4_1 = $2_1 + $6_1 | 0;
                         HEAP32[$13_1 >> 2] = $4_1;
                         $6_1 = $0_1 >>> 0 > $2_1 >>> 0 | $2_1 >>> 0 > $4_1 >>> 0;
                        }
                        if (!$6_1) {
                         break block76
                        }
                        HEAP32[$8_1 + 172 >> 2] = $1_1;
                        $2_1 = $1_1;
                        $13_1 = 8;
                       }
                       $1_1 = $2_1 >>> 0 < $34_1 >>> 0 ? $34_1 : $2_1;
                       if ($1_1 >>> 0 >= 41) {
                        break block72
                       }
                       $5_1 = $1_1 << 2;
                       block78 : {
                        block77 : {
                         while (1) {
                          if (!$5_1) {
                           break block77
                          }
                          $0_1 = $5_1 + $42_1 | 0;
                          $5_1 = $5_1 - 4 | 0;
                          $4_1 = HEAP32[$5_1 + ($8_1 + 12 | 0) >> 2];
                          $0_1 = HEAP32[$0_1 >> 2];
                          if (($4_1 | 0) == ($0_1 | 0)) {
                           continue
                          }
                          break;
                         };
                         if ($0_1 >>> 0 <= $4_1 >>> 0) {
                          break block77
                         }
                         $1_1 = $2_1;
                         break block78;
                        }
                        if ($1_1) {
                         $6_1 = 1;
                         $14_1 = 0;
                         block79 : {
                          if (($1_1 | 0) != 1) {
                           $26_1 = $1_1 & 1;
                           $22_1 = $1_1 & 62;
                           $5_1 = $8_1 + 12 | 0;
                           $4_1 = $8_1 + 504 | 0;
                           while (1) {
                            $20_1 = HEAP32[$5_1 >> 2];
                            $0_1 = $20_1 + (HEAP32[$4_1 >> 2] ^ -1) | 0;
                            $6_1 = $0_1 + ($6_1 & 1) | 0;
                            HEAP32[$5_1 >> 2] = $6_1;
                            $21_1 = $5_1 + 4 | 0;
                            $23_1 = HEAP32[$21_1 >> 2];
                            $2_1 = $23_1 + (HEAP32[$4_1 + 4 >> 2] ^ -1) | 0;
                            $0_1 = $2_1 + ($0_1 >>> 0 < $20_1 >>> 0 | $0_1 >>> 0 > $6_1 >>> 0) | 0;
                            HEAP32[$21_1 >> 2] = $0_1;
                            $6_1 = $2_1 >>> 0 < $23_1 >>> 0 | $0_1 >>> 0 < $2_1 >>> 0;
                            $4_1 = $4_1 + 8 | 0;
                            $5_1 = $5_1 + 8 | 0;
                            $14_1 = $14_1 + 2 | 0;
                            if (($22_1 | 0) != ($14_1 | 0)) {
                             continue
                            }
                            break;
                           };
                           if (!$26_1) {
                            break block79
                           }
                          }
                          $2_1 = $14_1 << 2;
                          $4_1 = $2_1 + ($8_1 + 12 | 0) | 0;
                          $0_1 = HEAP32[$4_1 >> 2];
                          $5_1 = $4_1;
                          $2_1 = $0_1 + (HEAP32[$2_1 + $28_1 >> 2] ^ -1) | 0;
                          $4_1 = $2_1 + $6_1 | 0;
                          HEAP32[$5_1 >> 2] = $4_1;
                          $6_1 = $0_1 >>> 0 > $2_1 >>> 0 | $2_1 >>> 0 > $4_1 >>> 0;
                         }
                         if (!$6_1) {
                          break block76
                         }
                        }
                        HEAP32[$8_1 + 172 >> 2] = $1_1;
                        $13_1 = $13_1 | 4;
                       }
                       $0_1 = $1_1 >>> 0 < $33_1 >>> 0 ? $33_1 : $1_1;
                       if ($0_1 >>> 0 >= 41) {
                        break block61
                       }
                       $5_1 = $0_1 << 2;
                       block81 : {
                        block80 : {
                         while (1) {
                          if (!$5_1) {
                           break block80
                          }
                          $2_1 = $5_1 + $41_1 | 0;
                          $5_1 = $5_1 - 4 | 0;
                          $4_1 = HEAP32[$5_1 + ($8_1 + 12 | 0) >> 2];
                          $2_1 = HEAP32[$2_1 >> 2];
                          if (($4_1 | 0) == ($2_1 | 0)) {
                           continue
                          }
                          break;
                         };
                         if ($2_1 >>> 0 <= $4_1 >>> 0) {
                          break block80
                         }
                         $0_1 = $1_1;
                         break block81;
                        }
                        if ($0_1) {
                         $6_1 = 1;
                         $14_1 = 0;
                         block82 : {
                          if (($0_1 | 0) != 1) {
                           $26_1 = $0_1 & 1;
                           $22_1 = $0_1 & 62;
                           $5_1 = $8_1 + 12 | 0;
                           $4_1 = $8_1 + 340 | 0;
                           while (1) {
                            $20_1 = HEAP32[$5_1 >> 2];
                            $1_1 = $20_1 + (HEAP32[$4_1 >> 2] ^ -1) | 0;
                            $6_1 = $1_1 + ($6_1 & 1) | 0;
                            HEAP32[$5_1 >> 2] = $6_1;
                            $21_1 = $5_1 + 4 | 0;
                            $23_1 = HEAP32[$21_1 >> 2];
                            $2_1 = $23_1 + (HEAP32[$4_1 + 4 >> 2] ^ -1) | 0;
                            $1_1 = $2_1 + ($1_1 >>> 0 < $20_1 >>> 0 | $1_1 >>> 0 > $6_1 >>> 0) | 0;
                            HEAP32[$21_1 >> 2] = $1_1;
                            $6_1 = $2_1 >>> 0 < $23_1 >>> 0 | $1_1 >>> 0 < $2_1 >>> 0;
                            $4_1 = $4_1 + 8 | 0;
                            $5_1 = $5_1 + 8 | 0;
                            $14_1 = $14_1 + 2 | 0;
                            if (($22_1 | 0) != ($14_1 | 0)) {
                             continue
                            }
                            break;
                           };
                           if (!$26_1) {
                            break block82
                           }
                          }
                          $2_1 = $14_1 << 2;
                          $4_1 = $2_1 + ($8_1 + 12 | 0) | 0;
                          $1_1 = HEAP32[$4_1 >> 2];
                          $5_1 = $4_1;
                          $2_1 = $1_1 + (HEAP32[$2_1 + $27_1 >> 2] ^ -1) | 0;
                          $4_1 = $2_1 + $6_1 | 0;
                          HEAP32[$5_1 >> 2] = $4_1;
                          $6_1 = $1_1 >>> 0 > $2_1 >>> 0 | $2_1 >>> 0 > $4_1 >>> 0;
                         }
                         if (!$6_1) {
                          break block76
                         }
                        }
                        HEAP32[$8_1 + 172 >> 2] = $0_1;
                        $13_1 = $13_1 + 2 | 0;
                       }
                       $2_1 = $0_1 >>> 0 < $11_1 >>> 0 ? $11_1 : $0_1;
                       if ($2_1 >>> 0 >= 41) {
                        break block70
                       }
                       $5_1 = $2_1 << 2;
                       block84 : {
                        block83 : {
                         while (1) {
                          if (!$5_1) {
                           break block83
                          }
                          $1_1 = $5_1 + $40_1 | 0;
                          $5_1 = $5_1 - 4 | 0;
                          $4_1 = HEAP32[$5_1 + ($8_1 + 12 | 0) >> 2];
                          $1_1 = HEAP32[$1_1 >> 2];
                          if (($4_1 | 0) == ($1_1 | 0)) {
                           continue
                          }
                          break;
                         };
                         if ($1_1 >>> 0 <= $4_1 >>> 0) {
                          break block83
                         }
                         $2_1 = $0_1;
                         break block84;
                        }
                        if ($2_1) {
                         $6_1 = 1;
                         $14_1 = 0;
                         block85 : {
                          if (($2_1 | 0) != 1) {
                           $26_1 = $2_1 & 1;
                           $22_1 = $2_1 & 62;
                           $5_1 = $8_1 + 12 | 0;
                           $4_1 = $8_1 + 176 | 0;
                           while (1) {
                            $20_1 = HEAP32[$5_1 >> 2];
                            $0_1 = $20_1 + (HEAP32[$4_1 >> 2] ^ -1) | 0;
                            $6_1 = $0_1 + ($6_1 & 1) | 0;
                            HEAP32[$5_1 >> 2] = $6_1;
                            $21_1 = $5_1 + 4 | 0;
                            $23_1 = HEAP32[$21_1 >> 2];
                            $1_1 = $23_1 + (HEAP32[$4_1 + 4 >> 2] ^ -1) | 0;
                            $0_1 = $1_1 + ($0_1 >>> 0 < $20_1 >>> 0 | $0_1 >>> 0 > $6_1 >>> 0) | 0;
                            HEAP32[$21_1 >> 2] = $0_1;
                            $6_1 = $1_1 >>> 0 < $23_1 >>> 0 | $0_1 >>> 0 < $1_1 >>> 0;
                            $4_1 = $4_1 + 8 | 0;
                            $5_1 = $5_1 + 8 | 0;
                            $14_1 = $14_1 + 2 | 0;
                            if (($22_1 | 0) != ($14_1 | 0)) {
                             continue
                            }
                            break;
                           };
                           if (!$26_1) {
                            break block85
                           }
                          }
                          $1_1 = $14_1 << 2;
                          $4_1 = $1_1 + ($8_1 + 12 | 0) | 0;
                          $0_1 = HEAP32[$4_1 >> 2];
                          $5_1 = $4_1;
                          $1_1 = $0_1 + (HEAP32[$1_1 + ($8_1 + 176 | 0) >> 2] ^ -1) | 0;
                          $4_1 = $1_1 + $6_1 | 0;
                          HEAP32[$5_1 >> 2] = $4_1;
                          $6_1 = $0_1 >>> 0 > $1_1 >>> 0 | $1_1 >>> 0 > $4_1 >>> 0;
                         }
                         if (!$6_1) {
                          break block76
                         }
                        }
                        HEAP32[$8_1 + 172 >> 2] = $2_1;
                        $13_1 = $13_1 + 1 | 0;
                       }
                       if (($3_1 | 0) == ($7_1 | 0)) {
                        break block86
                       }
                       HEAP8[$3_1 + $15_1 | 0] = $13_1 + 48;
                       block87 : {
                        if (!$2_1) {
                         $2_1 = 0;
                         break block87;
                        }
                        $13_1 = $2_1 << 2;
                        $1_1 = $13_1 - 4 | 0;
                        $3_1 = ($1_1 >>> 2 | 0) + 1 | 0;
                        $0_1 = $3_1 & 3;
                        block89 : {
                         block88 : {
                          if ($1_1 >>> 0 < 12) {
                           $3_1 = 0;
                           $5_1 = $8_1 + 12 | 0;
                           break block88;
                          }
                          $4_1 = $3_1 & 2147483644;
                          $3_1 = 0;
                          $5_1 = $8_1 + 12 | 0;
                          while (1) {
                           $1_1 = __wasm_i64_mul(HEAP32[$5_1 >> 2], 0, 10, 0);
                           $6_1 = i64toi32_i32$HIGH_BITS;
                           $14_1 = $3_1;
                           $3_1 = $1_1 + $3_1 | 0;
                           $1_1 = $14_1 >>> 0 > $3_1 >>> 0 ? $6_1 + 1 | 0 : $6_1;
                           HEAP32[$5_1 >> 2] = $3_1;
                           $3_1 = $5_1 + 4 | 0;
                           $14_1 = $3_1;
                           $3_1 = __wasm_i64_mul(HEAP32[$3_1 >> 2], 0, 10, 0) + $1_1 | 0;
                           $6_1 = i64toi32_i32$HIGH_BITS;
                           HEAP32[$14_1 >> 2] = $3_1;
                           $14_1 = $5_1 + 8 | 0;
                           $6_1 = $1_1 >>> 0 > $3_1 >>> 0 ? $6_1 + 1 | 0 : $6_1;
                           $1_1 = __wasm_i64_mul(HEAP32[$14_1 >> 2], 0, 10, 0) + $6_1 | 0;
                           $3_1 = i64toi32_i32$HIGH_BITS;
                           HEAP32[$14_1 >> 2] = $1_1;
                           $14_1 = $5_1 + 12 | 0;
                           $1_1 = $1_1 >>> 0 < $6_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
                           $3_1 = __wasm_i64_mul(HEAP32[$14_1 >> 2], 0, 10, 0) + $1_1 | 0;
                           HEAP32[$14_1 >> 2] = $3_1;
                           $6_1 = i64toi32_i32$HIGH_BITS;
                           $3_1 = $1_1 >>> 0 > $3_1 >>> 0 ? $6_1 + 1 | 0 : $6_1;
                           $5_1 = $5_1 + 16 | 0;
                           $4_1 = $4_1 - 4 | 0;
                           if ($4_1) {
                            continue
                           }
                           break;
                          };
                          if (!$0_1) {
                           break block89
                          }
                         }
                         $4_1 = $0_1 << 2;
                         while (1) {
                          $0_1 = __wasm_i64_mul(HEAP32[$5_1 >> 2], 0, 10, 0);
                          $1_1 = i64toi32_i32$HIGH_BITS;
                          $0_1 = $0_1 + $3_1 | 0;
                          $3_1 = $0_1 >>> 0 < $3_1 >>> 0 ? $1_1 + 1 | 0 : $1_1;
                          HEAP32[$5_1 >> 2] = $0_1;
                          $5_1 = $5_1 + 4 | 0;
                          $4_1 = $4_1 - 4 | 0;
                          if ($4_1) {
                           continue
                          }
                          break;
                         };
                        }
                        if (!$3_1) {
                         break block87
                        }
                        if (($2_1 | 0) == 40) {
                         break block64
                        }
                        HEAP32[$13_1 + ($8_1 + 12 | 0) >> 2] = $3_1;
                        $2_1 = $2_1 + 1 | 0;
                       }
                       HEAP32[$8_1 + 172 >> 2] = $2_1;
                       if (($9_1 | 0) != ($16_1 | 0)) {
                        continue
                       }
                       break;
                      };
                      $6_1 = 0;
                      $0_1 = $9_1;
                      break block69;
                     }
                     $135($7_1, $7_1, 1063156);
                     wasm2js_trap();
                    }
                    if ($7_1 >>> 0 < $9_1 >>> 0) {
                     break block90
                    }
                    block91 : {
                     if (($3_1 | 0) == ($9_1 | 0)) {
                      break block91
                     }
                     $0_1 = $9_1 - $3_1 | 0;
                     if (!$0_1) {
                      break block91
                     }
                     $160($3_1 + $15_1 | 0, 48, $0_1);
                    }
                    HEAP16[$17_1 + 8 >> 1] = $18_1;
                    HEAP32[$17_1 + 4 >> 2] = $9_1;
                    break block92;
                   }
                   $127(1062504, 28, 1063060);
                   wasm2js_trap();
                  }
                  $127(1062696, 29, 1063076);
                  wasm2js_trap();
                 }
                 $127(1062744, 28, 1063092);
                 wasm2js_trap();
                }
                $127(1062988, 54, 1063204);
                wasm2js_trap();
               }
               $127(1062916, 55, 1063188);
               wasm2js_trap();
              }
              $127(1060552, 27, 1060608);
              wasm2js_trap();
             }
             $134($3_1, $9_1, $7_1, 1063172);
             wasm2js_trap();
            }
            block104 : {
             block93 : {
              if (!$11_1) {
               break block93
              }
              $16_1 = $11_1 << 2;
              $3_1 = $16_1 - 4 | 0;
              $4_1 = ($3_1 >>> 2 | 0) + 1 | 0;
              $1_1 = $4_1 & 3;
              block95 : {
               block94 : {
                if ($3_1 >>> 0 < 12) {
                 $3_1 = 0;
                 $5_1 = $8_1 + 176 | 0;
                 break block94;
                }
                $4_1 = $4_1 & 2147483644;
                $3_1 = 0;
                $5_1 = $8_1 + 176 | 0;
                while (1) {
                 $9_1 = __wasm_i64_mul(HEAP32[$5_1 >> 2], 0, 5, 0);
                 $12_1 = i64toi32_i32$HIGH_BITS;
                 $9_1 = $3_1 + $9_1 | 0;
                 $3_1 = $3_1 >>> 0 > $9_1 >>> 0 ? $12_1 + 1 | 0 : $12_1;
                 HEAP32[$5_1 >> 2] = $9_1;
                 $9_1 = $5_1 + 4 | 0;
                 $13_1 = $9_1;
                 $9_1 = __wasm_i64_mul(HEAP32[$9_1 >> 2], 0, 5, 0) + $3_1 | 0;
                 $12_1 = i64toi32_i32$HIGH_BITS;
                 HEAP32[$13_1 >> 2] = $9_1;
                 $13_1 = $5_1 + 8 | 0;
                 $12_1 = $3_1 >>> 0 > $9_1 >>> 0 ? $12_1 + 1 | 0 : $12_1;
                 $3_1 = __wasm_i64_mul(HEAP32[$13_1 >> 2], 0, 5, 0) + $12_1 | 0;
                 $9_1 = i64toi32_i32$HIGH_BITS;
                 HEAP32[$13_1 >> 2] = $3_1;
                 $13_1 = $5_1 + 12 | 0;
                 $3_1 = $3_1 >>> 0 < $12_1 >>> 0 ? $9_1 + 1 | 0 : $9_1;
                 $9_1 = __wasm_i64_mul(HEAP32[$13_1 >> 2], 0, 5, 0) + $3_1 | 0;
                 HEAP32[$13_1 >> 2] = $9_1;
                 $12_1 = i64toi32_i32$HIGH_BITS;
                 $3_1 = $3_1 >>> 0 > $9_1 >>> 0 ? $12_1 + 1 | 0 : $12_1;
                 $5_1 = $5_1 + 16 | 0;
                 $4_1 = $4_1 - 4 | 0;
                 if ($4_1) {
                  continue
                 }
                 break;
                };
                if (!$1_1) {
                 break block95
                }
               }
               $4_1 = $1_1 << 2;
               while (1) {
                $1_1 = __wasm_i64_mul(HEAP32[$5_1 >> 2], 0, 5, 0);
                $9_1 = i64toi32_i32$HIGH_BITS;
                $1_1 = $1_1 + $3_1 | 0;
                $3_1 = $3_1 >>> 0 > $1_1 >>> 0 ? $9_1 + 1 | 0 : $9_1;
                HEAP32[$5_1 >> 2] = $1_1;
                $5_1 = $5_1 + 4 | 0;
                $4_1 = $4_1 - 4 | 0;
                if ($4_1) {
                 continue
                }
                break;
               };
              }
              if (!$3_1) {
               $12_1 = $11_1;
               break block93;
              }
              if (($11_1 | 0) == 40) {
               break block64
              }
              HEAP32[$16_1 + ($8_1 + 176 | 0) >> 2] = $3_1;
              $12_1 = $11_1 + 1 | 0;
             }
             HEAP32[$8_1 + 336 >> 2] = $12_1;
             $5_1 = $2_1 >>> 0 < $12_1 >>> 0 ? $12_1 : $2_1;
             if ($5_1 >>> 0 >= 41) {
              break block55
             }
             $5_1 = $5_1 << 2;
             $3_1 = $8_1 + 8 | 0;
             $4_1 = $8_1 + 172 | 0;
             block99 : {
              block98 : {
               block101 : {
                block100 : {
                 block97 : {
                  block96 : {
                   while (1) {
                    if (!$5_1) {
                     break block96
                    }
                    $2_1 = $5_1 + $4_1 | 0;
                    $1_1 = $3_1 + $5_1 | 0;
                    $5_1 = $5_1 - 4 | 0;
                    $1_1 = HEAP32[$1_1 >> 2];
                    $2_1 = HEAP32[$2_1 >> 2];
                    if (($1_1 | 0) == ($2_1 | 0)) {
                     continue
                    }
                    break;
                   };
                   switch (($1_1 >>> 0 > $2_1 >>> 0) - ($1_1 >>> 0 < $2_1 >>> 0) & 255) {
                   case 0:
                    break block96;
                   case 1:
                    break block97;
                   default:
                    break block98;
                   };
                  }
                  $1_1 = 0;
                  if ($6_1) {
                   break block99
                  }
                  $1_1 = $0_1 - 1 | 0;
                  if ($1_1 >>> 0 >= $7_1 >>> 0) {
                   break block100
                  }
                  if (!(HEAP8[$1_1 + $15_1 | 0] & 1)) {
                   break block98
                  }
                 }
                 if ($0_1 >>> 0 > $7_1 >>> 0) {
                  break block101
                 }
                 $2_1 = $0_1 + $15_1 | 0;
                 $5_1 = 0;
                 $4_1 = $15_1;
                 block102 : {
                  while (1) {
                   if (($0_1 | 0) == ($5_1 | 0)) {
                    break block102
                   }
                   $5_1 = $5_1 + 1 | 0;
                   $4_1 = $4_1 - 1 | 0;
                   $1_1 = $4_1 + $0_1 | 0;
                   if (HEAPU8[$1_1 | 0] == 57) {
                    continue
                   }
                   break;
                  };
                  HEAP8[$1_1 | 0] = HEAPU8[$1_1 | 0] + 1;
                  $2_1 = $5_1 - 1 | 0;
                  if (!$2_1) {
                   break block98
                  }
                  $160($1_1 + 1 | 0, 48, $2_1);
                  break block98;
                 }
                 $5_1 = 49;
                 block103 : {
                  if ($6_1) {
                   break block103
                  }
                  HEAP8[$15_1 | 0] = 49;
                  $5_1 = 48;
                  $1_1 = $0_1 - 1 | 0;
                  if (!$1_1) {
                   break block103
                  }
                  $160($15_1 + 1 | 0, 48, $1_1);
                 }
                 $18_1 = $18_1 + 1 | 0;
                 if ($32_1) {
                  break block98
                 }
                 if ($0_1 >>> 0 >= $7_1 >>> 0) {
                  break block98
                 }
                 HEAP8[$2_1 | 0] = $5_1;
                 $0_1 = $0_1 + 1 | 0;
                 break block98;
                }
                $135($1_1, $7_1, 1063108);
                wasm2js_trap();
               }
               $134(0, $0_1, $7_1, 1063124);
               wasm2js_trap();
              }
              if ($0_1 >>> 0 > $7_1 >>> 0) {
               break block104
              }
              $1_1 = $0_1;
             }
             $0_1 = $1_1;
             HEAP16[$17_1 + 8 >> 1] = $18_1;
             HEAP32[$17_1 + 4 >> 2] = $0_1;
             break block92;
            }
            $134(0, $0_1, $7_1, 1063140);
            wasm2js_trap();
           }
           HEAP32[$17_1 >> 2] = $15_1;
           global$0 = $8_1 + 832 | 0;
           break block105;
          }
          $134(0, $5_1, 40, 1060608);
          wasm2js_trap();
         }
         $134(0, $0_1, 40, 1060608);
         wasm2js_trap();
        }
        $135(40, 40, 1060608);
        wasm2js_trap();
       }
       $134(0, $2_1, 40, 1060608);
       wasm2js_trap();
      }
      $134(0, $1_1, 40, 1060608);
      wasm2js_trap();
     }
     $127(1060579, 26, 1060608);
     wasm2js_trap();
    }
   }
   $1_1 = $29_1 ? $38_1 : $37_1;
   $2_1 = $29_1 | $39_1;
   $0_1 = HEAP16[$10_1 + 1096 >> 1];
   if (($0_1 | 0) > ($19_1 | 0)) {
    $128($10_1 + 8 | 0, HEAP32[$10_1 + 1088 >> 2], HEAP32[$10_1 + 1092 >> 2], $0_1, $24_1, $10_1 + 1040 | 0);
    $0_1 = HEAP32[$10_1 + 12 >> 2];
    $3_1 = HEAP32[$10_1 + 8 >> 2];
    break block33;
   }
   $0_1 = 2;
   HEAP16[$10_1 + 1040 >> 1] = 2;
   if (!$24_1) {
    $0_1 = 1;
    HEAP32[$10_1 + 1048 >> 2] = 1;
    HEAP32[$10_1 + 1044 >> 2] = 1060471;
    $3_1 = $10_1 + 1040 | 0;
    break block33;
   }
   HEAP32[$10_1 + 1056 >> 2] = $24_1;
   HEAP16[$10_1 + 1052 >> 1] = 0;
   HEAP32[$10_1 + 1048 >> 2] = 2;
   HEAP32[$10_1 + 1044 >> 2] = 1060472;
   $3_1 = $10_1 + 1040 | 0;
  }
  HEAP32[$10_1 + 1100 >> 2] = $0_1;
  HEAP32[$10_1 + 1096 >> 2] = $3_1;
  HEAP32[$10_1 + 1092 >> 2] = $2_1;
  HEAP32[$10_1 + 1088 >> 2] = $1_1;
  $0_1 = $129($36_1, $10_1 + 1088 | 0);
  global$0 = $10_1 + 1136 | 0;
  return $0_1 | 0;
 }
 
 function $152($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0;
  block : {
   if (!$2_1) {
    break block
   }
   while (1) {
    $3_1 = HEAPU8[$0_1 | 0];
    $4_1 = HEAPU8[$1_1 | 0];
    if (($3_1 | 0) == ($4_1 | 0)) {
     $0_1 = $0_1 + 1 | 0;
     $1_1 = $1_1 + 1 | 0;
     $2_1 = $2_1 - 1 | 0;
     if ($2_1) {
      continue
     }
     break block;
    }
    break;
   };
   $5_1 = $3_1 - $4_1 | 0;
  }
  return $5_1;
 }
 
 function $153($0_1) {
  var $1_1 = 0, $2_1 = 0;
  $0_1 = Math_fround($0_1 + (wasm2js_scratch_store_i32(2, (wasm2js_scratch_store_f32($0_1), wasm2js_scratch_load_i32(2)) & -2147483648 | 1056964607), wasm2js_scratch_load_f32()));
  $2_1 = (wasm2js_scratch_store_f32($0_1), wasm2js_scratch_load_i32(2));
  $1_1 = $2_1 >>> 23 & 255;
  if ($1_1 >>> 0 <= 149) {
   $0_1 = (wasm2js_scratch_store_i32(2, ($1_1 >>> 0 < 127 ? -2147483648 : -8388608 >> $1_1 - 127) & $2_1), wasm2js_scratch_load_f32())
  }
  return $0_1;
 }
 
 function $154($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0.0, $5_1 = 0, $6_1 = 0.0;
  $2_1 = (wasm2js_scratch_store_f32($0_1), wasm2js_scratch_load_i32(2)) & 2147483647;
  $5_1 = (wasm2js_scratch_store_f32($1_1), wasm2js_scratch_load_i32(2)) & 2147483647;
  $3_1 = $2_1 >>> 0 < $5_1 >>> 0 ? $2_1 : $5_1;
  if (($3_1 | 0) != 2139095040) {
   block1 : {
    $2_1 = $2_1 >>> 0 > $5_1 >>> 0 ? $2_1 : $5_1;
    block : {
     if ($2_1 >>> 0 > 2139095039) {
      break block
     }
     if (!$3_1) {
      break block
     }
     if ($2_1 - $3_1 >>> 0 < 209715200) {
      break block1
     }
    }
    return Math_fround((wasm2js_scratch_store_i32(2, $2_1), wasm2js_scratch_load_f32()) + (wasm2js_scratch_store_i32(2, $3_1), wasm2js_scratch_load_f32()));
   }
   block2 : {
    if ($2_1 >>> 0 <= 1568669695) {
     $0_1 = Math_fround(1.0);
     if ($3_1 >>> 0 >= 562036736) {
      break block2
     }
     $3_1 = (wasm2js_scratch_store_f32(Math_fround((wasm2js_scratch_store_i32(2, $3_1), wasm2js_scratch_load_f32()) * Math_fround(1237940039285380274899124.0e3))), wasm2js_scratch_load_i32(2));
     $2_1 = (wasm2js_scratch_store_f32(Math_fround((wasm2js_scratch_store_i32(2, $2_1), wasm2js_scratch_load_f32()) * Math_fround(1237940039285380274899124.0e3))), wasm2js_scratch_load_i32(2));
     $0_1 = Math_fround(8.077935669463161e-28);
     break block2;
    }
    $3_1 = (wasm2js_scratch_store_f32(Math_fround((wasm2js_scratch_store_i32(2, $3_1), wasm2js_scratch_load_f32()) * Math_fround(8.077935669463161e-28))), wasm2js_scratch_load_i32(2));
    $2_1 = (wasm2js_scratch_store_f32(Math_fround((wasm2js_scratch_store_i32(2, $2_1), wasm2js_scratch_load_f32()) * Math_fround(8.077935669463161e-28))), wasm2js_scratch_load_i32(2));
    $0_1 = Math_fround(1237940039285380274899124.0e3);
   }
   $4_1 = +(wasm2js_scratch_store_i32(2, $3_1), wasm2js_scratch_load_f32());
   $6_1 = $4_1 * $4_1;
   $4_1 = +(wasm2js_scratch_store_i32(2, $2_1), wasm2js_scratch_load_f32());
   $0_1 = Math_fround($0_1 * Math_fround(Math_sqrt(Math_fround($6_1 + $4_1 * $4_1))));
  } else {
   $0_1 = Math_fround(Infinity)
  }
  return $0_1;
 }
 
 function $155($0_1, $1_1, $2_1, $3_1, $4_1) {
  var $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0;
  $6_1 = $0_1;
  $5_1 = $3_1;
  $7_1 = __wasm_i64_mul($5_1, 0, $1_1, 0);
  $8_1 = i64toi32_i32$HIGH_BITS;
  $10_1 = $4_1;
  $4_1 = 0;
  $3_1 = __wasm_i64_mul($1_1, 0, $10_1, $4_1);
  $1_1 = i64toi32_i32$HIGH_BITS;
  $4_1 = $1_1;
  $11_1 = $2_1;
  $2_1 = 0;
  $2_1 = __wasm_i64_mul($5_1, 0, $11_1, $2_1);
  $0_1 = $2_1 + $3_1 | 0;
  $5_1 = i64toi32_i32$HIGH_BITS + $1_1 | 0;
  $1_1 = $0_1 >>> 0 < $2_1 >>> 0 ? $5_1 + 1 | 0 : $5_1;
  $9_1 = $0_1 + $8_1 | 0;
  $5_1 = 0;
  $2_1 = $5_1 + $7_1 | 0;
  HEAP32[$6_1 >> 2] = $2_1;
  HEAP32[$6_1 + 4 >> 2] = $9_1;
  $7_1 = ($9_1 | 0) == ($8_1 | 0) & $7_1 >>> 0 > $2_1 >>> 0 | $9_1 >>> 0 < $8_1 >>> 0;
  $0_1 = ($1_1 | 0) == ($4_1 | 0) & $0_1 >>> 0 < $3_1 >>> 0 | $1_1 >>> 0 < $4_1 >>> 0;
  $2_1 = __wasm_i64_mul($10_1, 0, $11_1, 0) + $1_1 | 0;
  $0_1 = $0_1 + i64toi32_i32$HIGH_BITS | 0;
  $0_1 = $1_1 >>> 0 > $2_1 >>> 0 ? $0_1 + 1 | 0 : $0_1;
  $1_1 = $2_1 + $7_1 | 0;
  $0_1 = $1_1 >>> 0 < $2_1 >>> 0 ? $0_1 + 1 | 0 : $0_1;
  HEAP32[$6_1 + 8 >> 2] = $1_1;
  HEAP32[$6_1 + 12 >> 2] = $0_1;
 }
 
 function $156($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0.0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0.0, $13_1 = 0, $14_1 = 0, $15_1 = 0, $16_1 = 0.0, $17_1 = 0, $18_1 = 0, $19_1 = 0, $20_1 = 0, $21_1 = 0, $22_1 = 0, $23_1 = 0.0, $24_1 = 0, $25_1 = 0, $26_1 = 0, $27_1 = 0, $28_1 = 0, $29_1 = 0, $30_1 = 0, $31_1 = 0;
  $3_1 = global$0 - 560 | 0;
  global$0 = $3_1;
  HEAP32[$3_1 + 152 >> 2] = 0;
  HEAP32[$3_1 + 156 >> 2] = 0;
  HEAP32[$3_1 + 144 >> 2] = 0;
  HEAP32[$3_1 + 148 >> 2] = 0;
  HEAP32[$3_1 + 136 >> 2] = 0;
  HEAP32[$3_1 + 140 >> 2] = 0;
  HEAP32[$3_1 + 128 >> 2] = 0;
  HEAP32[$3_1 + 132 >> 2] = 0;
  HEAP32[$3_1 + 120 >> 2] = 0;
  HEAP32[$3_1 + 124 >> 2] = 0;
  HEAP32[$3_1 + 112 >> 2] = 0;
  HEAP32[$3_1 + 116 >> 2] = 0;
  HEAP32[$3_1 + 104 >> 2] = 0;
  HEAP32[$3_1 + 108 >> 2] = 0;
  HEAP32[$3_1 + 96 >> 2] = 0;
  HEAP32[$3_1 + 100 >> 2] = 0;
  HEAP32[$3_1 + 88 >> 2] = 0;
  HEAP32[$3_1 + 92 >> 2] = 0;
  HEAP32[$3_1 + 80 >> 2] = 0;
  HEAP32[$3_1 + 84 >> 2] = 0;
  HEAP32[$3_1 + 72 >> 2] = 0;
  HEAP32[$3_1 + 76 >> 2] = 0;
  HEAP32[$3_1 + 64 >> 2] = 0;
  HEAP32[$3_1 + 68 >> 2] = 0;
  HEAP32[$3_1 + 56 >> 2] = 0;
  HEAP32[$3_1 + 60 >> 2] = 0;
  HEAP32[$3_1 + 48 >> 2] = 0;
  HEAP32[$3_1 + 52 >> 2] = 0;
  HEAP32[$3_1 + 40 >> 2] = 0;
  HEAP32[$3_1 + 44 >> 2] = 0;
  HEAP32[$3_1 + 32 >> 2] = 0;
  HEAP32[$3_1 + 36 >> 2] = 0;
  HEAP32[$3_1 + 24 >> 2] = 0;
  HEAP32[$3_1 + 28 >> 2] = 0;
  HEAP32[$3_1 + 16 >> 2] = 0;
  HEAP32[$3_1 + 20 >> 2] = 0;
  HEAP32[$3_1 + 8 >> 2] = 0;
  HEAP32[$3_1 + 12 >> 2] = 0;
  HEAP32[$3_1 >> 2] = 0;
  HEAP32[$3_1 + 4 >> 2] = 0;
  HEAP32[$3_1 + 312 >> 2] = 0;
  HEAP32[$3_1 + 316 >> 2] = 0;
  HEAP32[$3_1 + 304 >> 2] = 0;
  HEAP32[$3_1 + 308 >> 2] = 0;
  HEAP32[$3_1 + 296 >> 2] = 0;
  HEAP32[$3_1 + 300 >> 2] = 0;
  HEAP32[$3_1 + 288 >> 2] = 0;
  HEAP32[$3_1 + 292 >> 2] = 0;
  HEAP32[$3_1 + 280 >> 2] = 0;
  HEAP32[$3_1 + 284 >> 2] = 0;
  HEAP32[$3_1 + 272 >> 2] = 0;
  HEAP32[$3_1 + 276 >> 2] = 0;
  HEAP32[$3_1 + 264 >> 2] = 0;
  HEAP32[$3_1 + 268 >> 2] = 0;
  HEAP32[$3_1 + 256 >> 2] = 0;
  HEAP32[$3_1 + 260 >> 2] = 0;
  HEAP32[$3_1 + 248 >> 2] = 0;
  HEAP32[$3_1 + 252 >> 2] = 0;
  HEAP32[$3_1 + 240 >> 2] = 0;
  HEAP32[$3_1 + 244 >> 2] = 0;
  HEAP32[$3_1 + 232 >> 2] = 0;
  HEAP32[$3_1 + 236 >> 2] = 0;
  HEAP32[$3_1 + 224 >> 2] = 0;
  HEAP32[$3_1 + 228 >> 2] = 0;
  HEAP32[$3_1 + 216 >> 2] = 0;
  HEAP32[$3_1 + 220 >> 2] = 0;
  HEAP32[$3_1 + 208 >> 2] = 0;
  HEAP32[$3_1 + 212 >> 2] = 0;
  HEAP32[$3_1 + 200 >> 2] = 0;
  HEAP32[$3_1 + 204 >> 2] = 0;
  HEAP32[$3_1 + 192 >> 2] = 0;
  HEAP32[$3_1 + 196 >> 2] = 0;
  HEAP32[$3_1 + 184 >> 2] = 0;
  HEAP32[$3_1 + 188 >> 2] = 0;
  HEAP32[$3_1 + 176 >> 2] = 0;
  HEAP32[$3_1 + 180 >> 2] = 0;
  HEAP32[$3_1 + 168 >> 2] = 0;
  HEAP32[$3_1 + 172 >> 2] = 0;
  HEAP32[$3_1 + 160 >> 2] = 0;
  HEAP32[$3_1 + 164 >> 2] = 0;
  HEAP32[$3_1 + 472 >> 2] = 0;
  HEAP32[$3_1 + 476 >> 2] = 0;
  HEAP32[$3_1 + 464 >> 2] = 0;
  HEAP32[$3_1 + 468 >> 2] = 0;
  HEAP32[$3_1 + 456 >> 2] = 0;
  HEAP32[$3_1 + 460 >> 2] = 0;
  HEAP32[$3_1 + 448 >> 2] = 0;
  HEAP32[$3_1 + 452 >> 2] = 0;
  HEAP32[$3_1 + 440 >> 2] = 0;
  HEAP32[$3_1 + 444 >> 2] = 0;
  HEAP32[$3_1 + 432 >> 2] = 0;
  HEAP32[$3_1 + 436 >> 2] = 0;
  HEAP32[$3_1 + 424 >> 2] = 0;
  HEAP32[$3_1 + 428 >> 2] = 0;
  HEAP32[$3_1 + 416 >> 2] = 0;
  HEAP32[$3_1 + 420 >> 2] = 0;
  HEAP32[$3_1 + 408 >> 2] = 0;
  HEAP32[$3_1 + 412 >> 2] = 0;
  HEAP32[$3_1 + 400 >> 2] = 0;
  HEAP32[$3_1 + 404 >> 2] = 0;
  HEAP32[$3_1 + 392 >> 2] = 0;
  HEAP32[$3_1 + 396 >> 2] = 0;
  HEAP32[$3_1 + 384 >> 2] = 0;
  HEAP32[$3_1 + 388 >> 2] = 0;
  HEAP32[$3_1 + 376 >> 2] = 0;
  HEAP32[$3_1 + 380 >> 2] = 0;
  HEAP32[$3_1 + 368 >> 2] = 0;
  HEAP32[$3_1 + 372 >> 2] = 0;
  HEAP32[$3_1 + 360 >> 2] = 0;
  HEAP32[$3_1 + 364 >> 2] = 0;
  HEAP32[$3_1 + 352 >> 2] = 0;
  HEAP32[$3_1 + 356 >> 2] = 0;
  HEAP32[$3_1 + 344 >> 2] = 0;
  HEAP32[$3_1 + 348 >> 2] = 0;
  HEAP32[$3_1 + 336 >> 2] = 0;
  HEAP32[$3_1 + 340 >> 2] = 0;
  HEAP32[$3_1 + 328 >> 2] = 0;
  HEAP32[$3_1 + 332 >> 2] = 0;
  HEAP32[$3_1 + 320 >> 2] = 0;
  HEAP32[$3_1 + 324 >> 2] = 0;
  $160($3_1 + 480 | 0, 0, 80);
  $11_1 = HEAP32[265915];
  $7_1 = $11_1;
  $4_1 = ($2_1 - 3 | 0) / 24 | 0;
  $18_1 = ($4_1 | 0) > 0 ? $4_1 : 0;
  $4_1 = $18_1;
  $8_1 = ($4_1 << 2) + 1063676 | 0;
  while (1) {
   HEAPF64[($5_1 << 3) + $3_1 >> 3] = ($4_1 | 0) < 0 ? 0.0 : +HEAP32[$8_1 >> 2];
   $10_1 = $5_1 >>> 0 < $7_1 >>> 0;
   if ($10_1) {
    $8_1 = $8_1 + 4 | 0;
    $4_1 = $4_1 + 1 | 0;
    $5_1 = $5_1 + $10_1 | 0;
    if ($7_1 >>> 0 >= $5_1 >>> 0) {
     continue
    }
   }
   break;
  };
  $4_1 = 0;
  while (1) {
   $5_1 = $4_1 << 3;
   HEAPF64[$5_1 + ($3_1 + 320 | 0) >> 3] = HEAPF64[$0_1 >> 3] * HEAPF64[$3_1 + $5_1 >> 3] + 0.0;
   $5_1 = $4_1 >>> 0 < $11_1 >>> 0;
   if ($5_1) {
    $4_1 = $5_1 + $4_1 | 0;
    if ($11_1 >>> 0 >= $4_1 >>> 0) {
     continue
    }
   }
   break;
  };
  $13_1 = Math_imul($18_1, -24) + $2_1 | 0;
  $7_1 = $13_1 - 24 | 0;
  $19_1 = $7_1 >>> 0 > 2046;
  $20_1 = $7_1 >>> 0 < 4294965305;
  $21_1 = ($7_1 | 0) < -1022;
  $22_1 = ($7_1 | 0) > 1023;
  wasm2js_scratch_store_i32(0, 0);
  $17_1 = $19_1 ? ($7_1 >>> 0 >= 3069 ? 3069 : $7_1) - 2046 | 0 : $13_1 - 1047 | 0;
  $15_1 = $20_1 ? ($7_1 >>> 0 <= 4294964336 ? -2960 : $7_1) + 1938 | 0 : $13_1 + 945 | 0;
  wasm2js_scratch_store_i32(1, ($22_1 ? $17_1 : $21_1 ? $15_1 : $7_1) + 1023 << 20);
  $12_1 = ($22_1 ? ($19_1 ? Infinity : 8988465674311579538646525.0e283) : $21_1 ? ($20_1 ? 0.0 : 2.004168360008973e-292) : 1.0) * +wasm2js_scratch_load_f64();
  $27_1 = (($11_1 << 2) + $3_1 | 0) + 476 | 0;
  $28_1 = 47 - $13_1 & 31;
  $24_1 = 48 - $13_1 & 31;
  $25_1 = ($7_1 | 0) > 0;
  $29_1 = $7_1 - 1 | 0;
  $4_1 = $11_1;
  block18 : {
   label7 : while (1) {
    $2_1 = $4_1;
    $6_1 = HEAPF64[($3_1 + 320 | 0) + ($4_1 << 3) >> 3];
    block : {
     if (!$4_1) {
      break block
     }
     $9_1 = $3_1 + 480 | 0;
     $5_1 = $4_1;
     while (1) {
      $23_1 = $6_1;
      $16_1 = $6_1 * 5.9604644775390625e-08;
      if (Math_abs($16_1) < 2147483647.0) {
       $4_1 = ~~$16_1
      } else {
       $4_1 = -2147483648
      }
      $6_1 = +($4_1 | 0);
      $16_1 = $23_1 + $6_1 * -16777216.0;
      if (Math_abs($16_1) < 2147483647.0) {
       $4_1 = ~~$16_1
      } else {
       $4_1 = -2147483648
      }
      HEAP32[$9_1 >> 2] = $4_1;
      $6_1 = HEAPF64[(($5_1 << 3) + $3_1 | 0) + 312 >> 3] + $6_1;
      $4_1 = ($5_1 | 0) == 1;
      if ($4_1) {
       break block
      }
      $9_1 = $9_1 + 4 | 0;
      $5_1 = $4_1 ? 1 : $5_1 - 1 | 0;
      if ($5_1) {
       continue
      }
      break;
     };
    }
    block2 : {
     block1 : {
      if (!$22_1) {
       if ($21_1) {
        break block1
       }
       $4_1 = $7_1;
       break block2;
      }
      $6_1 = $6_1 * 8988465674311579538646525.0e283;
      $6_1 = $19_1 ? $6_1 * 8988465674311579538646525.0e283 : $6_1;
      $4_1 = $17_1;
      break block2;
     }
     $6_1 = $6_1 * 2.004168360008973e-292;
     $6_1 = $20_1 ? $6_1 * 2.004168360008973e-292 : $6_1;
     $4_1 = $15_1;
    }
    wasm2js_scratch_store_i32(0, 0);
    wasm2js_scratch_store_i32(1, $4_1 + 1023 << 20);
    $6_1 = $6_1 * +wasm2js_scratch_load_f64();
    $6_1 = $6_1 + Math_floor($6_1 * .125) * -8.0;
    if (Math_abs($6_1) < 2147483647.0) {
     $14_1 = ~~$6_1
    } else {
     $14_1 = -2147483648
    }
    $6_1 = $6_1 - +($14_1 | 0);
    block4 : {
     block15 : {
      block6 : {
       block5 : {
        block3 : {
         if (!$25_1) {
          $10_1 = HEAP32[(($2_1 << 2) + $3_1 | 0) + 476 >> 2] >> 23;
          if (!$7_1) {
           break block3
          }
          $10_1 = 2;
          $4_1 = 0;
          if (!($6_1 >= .5)) {
           break block4
          }
          break block5;
         }
         $5_1 = (($2_1 << 2) + $3_1 | 0) + 476 | 0;
         $10_1 = HEAP32[$5_1 >> 2];
         $4_1 = $10_1 >> $24_1;
         $8_1 = $5_1;
         $5_1 = $10_1 - ($4_1 << $24_1) | 0;
         HEAP32[$8_1 >> 2] = $5_1;
         $14_1 = $4_1 + $14_1 | 0;
         $10_1 = $5_1 >> $28_1;
        }
        if (($10_1 | 0) <= 0) {
         break block6
        }
       }
       $9_1 = 1;
       block7 : {
        if (!$2_1) {
         break block7
        }
        $4_1 = 0;
        $8_1 = 0;
        if (($2_1 | 0) != 1) {
         $30_1 = $2_1 & 1;
         $31_1 = $2_1 & 30;
         $5_1 = $3_1 + 480 | 0;
         while (1) {
          $9_1 = HEAP32[$5_1 >> 2];
          block9 : {
           block8 : {
            if ($8_1) {
             $8_1 = 16777215
            } else {
             if (!$9_1) {
              break block8
             }
             $8_1 = 16777216;
            }
            HEAP32[$5_1 >> 2] = $8_1 - $9_1;
            $9_1 = 0;
            break block9;
           }
           $9_1 = 1;
          }
          $8_1 = $5_1 + 4 | 0;
          $26_1 = HEAP32[$8_1 >> 2];
          block11 : {
           block10 : {
            if ($9_1) {
             if (!$26_1) {
              break block10
             }
             $9_1 = 16777216;
            } else {
             $9_1 = 16777215
            }
            HEAP32[$8_1 >> 2] = $9_1 - $26_1;
            $9_1 = 0;
            $8_1 = 1;
            break block11;
           }
           $9_1 = 1;
           $8_1 = 0;
          }
          $5_1 = $5_1 + 8 | 0;
          $4_1 = $4_1 + 2 | 0;
          if (($31_1 | 0) != ($4_1 | 0)) {
           continue
          }
          break;
         };
         if (!$30_1) {
          break block7
         }
        }
        $4_1 = ($3_1 + 480 | 0) + ($4_1 << 2) | 0;
        $5_1 = HEAP32[$4_1 >> 2];
        if ($8_1) {
         $8_1 = 16777215
        } else {
         $9_1 = 1;
         if (!$5_1) {
          break block7
         }
         $8_1 = 16777216;
        }
        HEAP32[$4_1 >> 2] = $8_1 - $5_1;
        $9_1 = 0;
       }
       block12 : {
        if (!$25_1) {
         break block12
        }
        $5_1 = 8388607;
        block13 : {
         switch ($29_1 | 0) {
         case 1:
          $5_1 = 4194303;
          break;
         case 0:
          break block13;
         default:
          break block12;
         };
        }
        $4_1 = (($2_1 << 2) + $3_1 | 0) + 476 | 0;
        HEAP32[$4_1 >> 2] = HEAP32[$4_1 >> 2] & $5_1;
       }
       $14_1 = $14_1 + 1 | 0;
       if (($10_1 | 0) == 2) {
        break block15
       }
      }
      $4_1 = $10_1;
      break block4;
     }
     $6_1 = 1.0 - $6_1;
     $6_1 = $9_1 ? $6_1 : $6_1 - $12_1;
     $4_1 = 2;
    }
    $10_1 = $4_1;
    if ($6_1 == 0.0) {
     $5_1 = $27_1;
     block16 : {
      $4_1 = $2_1;
      $9_1 = $4_1 - 1 | 0;
      if ($11_1 >>> 0 > $9_1 >>> 0) {
       break block16
      }
      $8_1 = 0;
      while (1) {
       block17 : {
        $8_1 = HEAP32[($3_1 + 480 | 0) + ($9_1 << 2) >> 2] | $8_1;
        if ($9_1 >>> 0 <= $11_1 >>> 0) {
         break block17
        }
        $9_1 = $9_1 - ($9_1 >>> 0 > $11_1 >>> 0) | 0;
        if ($11_1 >>> 0 <= $9_1 >>> 0) {
         continue
        }
       }
       break;
      };
      $4_1 = $2_1;
      if (!$8_1) {
       break block16
      }
      $5_1 = (($4_1 << 2) + $3_1 | 0) + 476 | 0;
      while (1) {
       $2_1 = $2_1 - 1 | 0;
       $7_1 = $7_1 - 24 | 0;
       $0_1 = HEAP32[$5_1 >> 2];
       $5_1 = $5_1 - 4 | 0;
       if (!$0_1) {
        continue
       }
       break;
      };
      break block18;
     }
     while (1) {
      $4_1 = $4_1 + 1 | 0;
      $10_1 = HEAP32[$5_1 >> 2];
      $5_1 = $5_1 - 4 | 0;
      if (!$10_1) {
       continue
      }
      break;
     };
     if ($2_1 >>> 0 >= $4_1 >>> 0) {
      continue
     }
     $8_1 = $2_1 + 1 | 0;
     while (1) {
      $2_1 = $8_1 << 3;
      $5_1 = $2_1 + $3_1 | 0;
      HEAPF64[$5_1 >> 3] = HEAP32[($8_1 + $18_1 << 2) + 1063676 >> 2];
      HEAPF64[$2_1 + ($3_1 + 320 | 0) >> 3] = HEAPF64[$0_1 >> 3] * HEAPF64[$5_1 >> 3] + 0.0;
      if ($4_1 >>> 0 <= $8_1 >>> 0) {
       continue label7
      }
      $2_1 = ($4_1 >>> 0 > $8_1 >>> 0) + $8_1 | 0;
      $8_1 = $2_1;
      if ($2_1 >>> 0 <= $4_1 >>> 0) {
       continue
      }
      break;
     };
     continue;
    }
    break;
   };
   block19 : {
    block21 : {
     block20 : {
      $5_1 = 0 - $7_1 | 0;
      if (($5_1 | 0) <= 1023) {
       if (($5_1 | 0) >= -1022) {
        break block19
       }
       $6_1 = $6_1 * 2.004168360008973e-292;
       if ($5_1 >>> 0 <= 4294965304) {
        break block20
       }
       $5_1 = 969 - $7_1 | 0;
       break block19;
      }
      $6_1 = $6_1 * 8988465674311579538646525.0e283;
      if ($5_1 >>> 0 > 2046) {
       break block21
      }
      $5_1 = -1023 - $7_1 | 0;
      break block19;
     }
     $6_1 = $6_1 * 2.004168360008973e-292;
     $5_1 = ($5_1 >>> 0 <= 4294964336 ? -2960 : $5_1) + 1938 | 0;
     break block19;
    }
    $6_1 = $6_1 * 8988465674311579538646525.0e283;
    $5_1 = ($5_1 >>> 0 >= 3069 ? 3069 : $5_1) - 2046 | 0;
   }
   wasm2js_scratch_store_i32(0, 0);
   wasm2js_scratch_store_i32(1, $5_1 + 1023 << 20);
   $6_1 = $6_1 * +wasm2js_scratch_load_f64();
   if ($6_1 >= 16777216.0) {
    $4_1 = ($3_1 + 480 | 0) + ($2_1 << 2) | 0;
    $23_1 = $6_1;
    $12_1 = $6_1 * 5.9604644775390625e-08;
    if (Math_abs($12_1) < 2147483647.0) {
     $0_1 = ~~$12_1
    } else {
     $0_1 = -2147483648
    }
    $6_1 = +($0_1 | 0);
    $12_1 = $23_1 + $6_1 * -16777216.0;
    if (Math_abs($12_1) < 2147483647.0) {
     $0_1 = ~~$12_1
    } else {
     $0_1 = -2147483648
    }
    HEAP32[$4_1 >> 2] = $0_1;
    $7_1 = $13_1;
    $2_1 = $2_1 + 1 | 0;
   }
   HEAP32[($3_1 + 480 | 0) + ($2_1 << 2) >> 2] = Math_abs($6_1) < 2147483647.0 ? ~~$6_1 : -2147483648;
  }
  block23 : {
   block24 : {
    block22 : {
     if (($7_1 | 0) <= 1023) {
      if (($7_1 | 0) < -1022) {
       break block22
      }
      $6_1 = 1.0;
      break block23;
     }
     if ($7_1 >>> 0 > 2046) {
      break block24
     }
     $7_1 = $7_1 - 1023 | 0;
     $6_1 = 8988465674311579538646525.0e283;
     break block23;
    }
    if ($7_1 >>> 0 > 4294965304) {
     $7_1 = $7_1 + 969 | 0;
     $6_1 = 2.004168360008973e-292;
     break block23;
    }
    $7_1 = ($7_1 >>> 0 <= 4294964336 ? -2960 : $7_1) + 1938 | 0;
    $6_1 = 0.0;
    break block23;
   }
   $7_1 = ($7_1 >>> 0 >= 3069 ? 3069 : $7_1) - 2046 | 0;
   $6_1 = Infinity;
  }
  wasm2js_scratch_store_i32(0, 0);
  wasm2js_scratch_store_i32(1, $7_1 + 1023 << 20);
  $6_1 = $6_1 * +wasm2js_scratch_load_f64();
  if ($2_1 & 1) {
   $0_1 = $2_1
  } else {
   HEAPF64[($3_1 + 320 | 0) + ($2_1 << 3) >> 3] = $6_1 * +HEAP32[($3_1 + 480 | 0) + ($2_1 << 2) >> 2];
   $6_1 = $6_1 * 5.9604644775390625e-08;
   $0_1 = $2_1 - 1 | 0;
  }
  if ($2_1) {
   $5_1 = (($0_1 << 3) + $3_1 | 0) + 312 | 0;
   $4_1 = (($0_1 << 2) + $3_1 | 0) + 476 | 0;
   while (1) {
    $12_1 = $6_1 * 5.9604644775390625e-08;
    HEAPF64[$5_1 >> 3] = $12_1 * +HEAP32[$4_1 >> 2];
    HEAPF64[$5_1 + 8 >> 3] = $6_1 * +HEAP32[$4_1 + 4 >> 2];
    $5_1 = $5_1 - 16 | 0;
    $4_1 = $4_1 - 8 | 0;
    $6_1 = $12_1 * 5.9604644775390625e-08;
    $7_1 = ($0_1 | 0) != 1;
    $0_1 = $0_1 - 2 | 0;
    if ($7_1) {
     continue
    }
    break;
   };
  }
  $8_1 = $2_1 + 1 | 0;
  $9_1 = ($3_1 + 320 | 0) + ($2_1 << 3) | 0;
  $5_1 = $2_1;
  while (1) {
   $0_1 = $5_1;
   $7_1 = $2_1 - $5_1 | 0;
   $4_1 = $7_1 >>> 0 > $11_1 >>> 0 ? $11_1 : $7_1;
   block26 : {
    block25 : {
     if (!$4_1) {
      $6_1 = 0.0;
      $4_1 = 0;
      break block25;
     }
     $4_1 = $4_1 + 1 | 0;
     $13_1 = $4_1 & 1;
     $17_1 = $4_1 & -2;
     $6_1 = 0.0;
     $5_1 = 0;
     $4_1 = 0;
     while (1) {
      $15_1 = $5_1 + $9_1 | 0;
      $6_1 = $6_1 + HEAPF64[$5_1 + 1063944 >> 3] * HEAPF64[$15_1 >> 3] + HEAPF64[$5_1 + 1063952 >> 3] * HEAPF64[$15_1 + 8 >> 3];
      $5_1 = $5_1 + 16 | 0;
      $4_1 = $4_1 + 2 | 0;
      if (($17_1 | 0) != ($4_1 | 0)) {
       continue
      }
      break;
     };
     if (!$13_1) {
      break block26
     }
    }
    $6_1 = $6_1 + HEAPF64[($4_1 << 3) + 1063944 >> 3] * HEAPF64[($3_1 + 320 | 0) + ($0_1 + $4_1 << 3) >> 3];
   }
   HEAPF64[($3_1 + 160 | 0) + ($7_1 << 3) >> 3] = $6_1;
   $9_1 = $9_1 - 8 | 0;
   $5_1 = $0_1 - 1 | 0;
   if ($0_1) {
    continue
   }
   break;
  };
  $0_1 = $8_1 & 3;
  block27 : {
   if (!$0_1) {
    $6_1 = 0.0;
    $4_1 = $2_1;
    break block27;
   }
   $5_1 = ($3_1 + 160 | 0) + ($2_1 << 3) | 0;
   $6_1 = 0.0;
   $4_1 = $2_1;
   while (1) {
    $4_1 = $4_1 - 1 | 0;
    $6_1 = $6_1 + HEAPF64[$5_1 >> 3];
    $5_1 = $5_1 - 8 | 0;
    $0_1 = $0_1 - 1 | 0;
    if ($0_1) {
     continue
    }
    break;
   };
  }
  if ($2_1 >>> 0 >= 3) {
   $5_1 = (($4_1 << 3) + $3_1 | 0) + 136 | 0;
   while (1) {
    $6_1 = $6_1 + HEAPF64[$5_1 + 24 >> 3] + HEAPF64[$5_1 + 16 >> 3] + HEAPF64[$5_1 + 8 >> 3] + HEAPF64[$5_1 >> 3];
    $5_1 = $5_1 - 32 | 0;
    $0_1 = ($4_1 | 0) != 3;
    $4_1 = $4_1 - 4 | 0;
    if ($0_1) {
     continue
    }
    break;
   };
  }
  HEAPF64[$1_1 >> 3] = $10_1 ? -$6_1 : $6_1;
  global$0 = $3_1 + 560 | 0;
  return $14_1 & 7;
 }
 
 function $157($0_1) {
  var $1_1 = 0.0, $2_1 = 0.0, $3_1 = 0, $4_1 = 0.0, $5_1 = 0, $6_1 = 0, $7_1 = 0;
  $5_1 = global$0 - 16 | 0;
  global$0 = $5_1;
  $1_1 = +$0_1;
  $6_1 = (wasm2js_scratch_store_f32($0_1), wasm2js_scratch_load_i32(2));
  $3_1 = $6_1 & 2147483647;
  block5 : {
   if ($3_1 >>> 0 >= 1061752795) {
    if ($3_1 >>> 0 >= 1081824210) {
     if ($3_1 >>> 0 >= 1088565718) {
      block2 : {
       block1 : {
        block4 : {
         block3 : {
          if ($3_1 >>> 0 <= 2139095039) {
           HEAP32[$5_1 + 8 >> 2] = 0;
           HEAP32[$5_1 + 12 >> 2] = 0;
           block : {
            if ($3_1 >>> 0 <= 1305022426) {
             $2_1 = $1_1 * .6366197723675814 + 6755399441055744.0 + -6755399441055744.0;
             $1_1 = $1_1 + $2_1 * -1.5707963109016418 + $2_1 * -1.5893254773528196e-08;
             $3_1 = Math_abs($2_1) < 2147483647.0 ? ~~$2_1 : -2147483648;
             break block;
            }
            $7_1 = $3_1;
            $3_1 = ($3_1 >>> 23 | 0) - 150 | 0;
            HEAPF64[$5_1 >> 3] = (wasm2js_scratch_store_i32(2, $7_1 - ($3_1 << 23) | 0), wasm2js_scratch_load_f32());
            $3_1 = $156($5_1, $5_1 + 8 | 0, $3_1);
            if (($6_1 | 0) >= 0) {
             $1_1 = HEAPF64[$5_1 + 8 >> 3];
             break block;
            }
            $3_1 = 0 - $3_1 | 0;
            $1_1 = -HEAPF64[$5_1 + 8 >> 3];
           }
           switch (($3_1 & 3) - 1 | 0) {
           case 0:
            break block1;
           case 1:
            break block2;
           case 2:
            break block3;
           default:
            break block4;
           };
          }
          $0_1 = Math_fround($0_1 - $0_1);
          break block5;
         }
         $1_1 = $1_1 * $1_1;
         $2_1 = $1_1 * $1_1;
         $0_1 = Math_fround(-Math_fround($1_1 * -.499999997251031 + 1.0 + $2_1 * .04166662332373906 + $1_1 * $2_1 * ($1_1 * 2.439044879627741e-05 + -.001388676377460993)));
         break block5;
        }
        $2_1 = $1_1 * $1_1;
        $4_1 = $1_1 * $2_1;
        $0_1 = Math_fround($4_1 * ($2_1 * $2_1) * ($2_1 * 2.718311493989822e-06 + -1.9839334836096632e-04) + ($1_1 + $4_1 * ($2_1 * .008333329385889463 + -.16666666641626524)));
        break block5;
       }
       $1_1 = $1_1 * $1_1;
       $2_1 = $1_1 * $1_1;
       $0_1 = Math_fround($1_1 * -.499999997251031 + 1.0 + $2_1 * .04166662332373906 + $1_1 * $2_1 * ($1_1 * 2.439044879627741e-05 + -.001388676377460993));
       break block5;
      }
      $2_1 = $1_1 * $1_1;
      $4_1 = $2_1 * -$1_1;
      $0_1 = Math_fround($4_1 * ($2_1 * $2_1) * ($2_1 * 2.718311493989822e-06 + -1.9839334836096632e-04) + ($4_1 * ($2_1 * .008333329385889463 + -.16666666641626524) - $1_1));
      break block5;
     }
     if ($3_1 >>> 0 >= 1085271520) {
      $2_1 = (($6_1 | 0) >= 0 ? -6.283185307179586 : 6.283185307179586) + $1_1;
      $1_1 = $2_1 * $2_1;
      $4_1 = $2_1 * $1_1;
      $0_1 = Math_fround($4_1 * ($1_1 * $1_1) * ($1_1 * 2.718311493989822e-06 + -1.9839334836096632e-04) + ($2_1 + $4_1 * ($1_1 * .008333329385889463 + -.16666666641626524)));
      break block5;
     }
     if (($6_1 | 0) >= 0) {
      $1_1 = $1_1 + -4.71238898038469;
      $1_1 = $1_1 * $1_1;
      $2_1 = $1_1 * $1_1;
      $0_1 = Math_fround(-Math_fround($1_1 * -.499999997251031 + 1.0 + $2_1 * .04166662332373906 + $1_1 * $2_1 * ($1_1 * 2.439044879627741e-05 + -.001388676377460993)));
      break block5;
     }
     $1_1 = $1_1 + 4.71238898038469;
     $1_1 = $1_1 * $1_1;
     $2_1 = $1_1 * $1_1;
     $0_1 = Math_fround($1_1 * -.499999997251031 + 1.0 + $2_1 * .04166662332373906 + $1_1 * $2_1 * ($1_1 * 2.439044879627741e-05 + -.001388676377460993));
     break block5;
    }
    if ($3_1 >>> 0 >= 1075235812) {
     $2_1 = (($6_1 | 0) >= 0 ? -3.141592653589793 : 3.141592653589793) + $1_1;
     $1_1 = $2_1 * $2_1;
     $4_1 = $1_1 * -$2_1;
     $0_1 = Math_fround($4_1 * ($1_1 * $1_1) * ($1_1 * 2.718311493989822e-06 + -1.9839334836096632e-04) + ($4_1 * ($1_1 * .008333329385889463 + -.16666666641626524) - $2_1));
     break block5;
    }
    if (($6_1 | 0) >= 0) {
     $1_1 = $1_1 + -1.5707963267948966;
     $1_1 = $1_1 * $1_1;
     $2_1 = $1_1 * $1_1;
     $0_1 = Math_fround($1_1 * -.499999997251031 + 1.0 + $2_1 * .04166662332373906 + $1_1 * $2_1 * ($1_1 * 2.439044879627741e-05 + -.001388676377460993));
     break block5;
    }
    $1_1 = $1_1 + 1.5707963267948966;
    $1_1 = $1_1 * $1_1;
    $2_1 = $1_1 * $1_1;
    $0_1 = Math_fround(-Math_fround($1_1 * -.499999997251031 + 1.0 + $2_1 * .04166662332373906 + $1_1 * $2_1 * ($1_1 * 2.439044879627741e-05 + -.001388676377460993)));
    break block5;
   }
   if ($3_1 >>> 0 >= 964689920) {
    $2_1 = $1_1 * $1_1;
    $4_1 = $2_1 * $1_1;
    $0_1 = Math_fround($4_1 * ($2_1 * $2_1) * ($2_1 * 2.718311493989822e-06 + -1.9839334836096632e-04) + ($4_1 * ($2_1 * .008333329385889463 + -.16666666641626524) + $1_1));
    break block5;
   }
   HEAPF32[$5_1 + 8 >> 2] = $3_1 >>> 0 < 8388608 ? Math_fround($0_1 * Math_fround(7.52316384526264e-37)) : Math_fround($0_1 + Math_fround(1329227995784915872903807.0e12));
  }
  global$0 = $5_1 + 16 | 0;
  return $0_1;
 }
 
 function $158($0_1) {
  var $1_1 = 0.0, $2_1 = 0.0, $3_1 = 0, $4_1 = 0.0, $5_1 = 0, $6_1 = 0, $7_1 = 0;
  $5_1 = global$0 - 16 | 0;
  global$0 = $5_1;
  $1_1 = +$0_1;
  block5 : {
   block7 : {
    block6 : {
     $6_1 = (wasm2js_scratch_store_f32($0_1), wasm2js_scratch_load_i32(2));
     $3_1 = $6_1 & 2147483647;
     if ($3_1 >>> 0 >= 1061752795) {
      if ($3_1 >>> 0 >= 1081824210) {
       if ($3_1 >>> 0 >= 1088565718) {
        block2 : {
         block1 : {
          block4 : {
           block3 : {
            if ($3_1 >>> 0 <= 2139095039) {
             HEAP32[$5_1 + 8 >> 2] = 0;
             HEAP32[$5_1 + 12 >> 2] = 0;
             block : {
              if ($3_1 >>> 0 <= 1305022426) {
               $2_1 = $1_1 * .6366197723675814 + 6755399441055744.0 + -6755399441055744.0;
               $1_1 = $1_1 + $2_1 * -1.5707963109016418 + $2_1 * -1.5893254773528196e-08;
               $3_1 = Math_abs($2_1) < 2147483647.0 ? ~~$2_1 : -2147483648;
               break block;
              }
              $7_1 = $3_1;
              $3_1 = ($3_1 >>> 23 | 0) - 150 | 0;
              HEAPF64[$5_1 >> 3] = (wasm2js_scratch_store_i32(2, $7_1 - ($3_1 << 23) | 0), wasm2js_scratch_load_f32());
              $3_1 = $156($5_1, $5_1 + 8 | 0, $3_1);
              if (($6_1 | 0) >= 0) {
               $1_1 = HEAPF64[$5_1 + 8 >> 3];
               break block;
              }
              $3_1 = 0 - $3_1 | 0;
              $1_1 = -HEAPF64[$5_1 + 8 >> 3];
             }
             switch (($3_1 & 3) - 1 | 0) {
             case 0:
              break block1;
             case 1:
              break block2;
             case 2:
              break block3;
             default:
              break block4;
             };
            }
            $0_1 = Math_fround($0_1 - $0_1);
            break block5;
           }
           $2_1 = $1_1 * $1_1;
           $4_1 = $1_1 * $2_1;
           $0_1 = Math_fround($4_1 * ($2_1 * $2_1) * ($2_1 * 2.718311493989822e-06 + -1.9839334836096632e-04) + ($1_1 + $4_1 * ($2_1 * .008333329385889463 + -.16666666641626524)));
           break block5;
          }
          $1_1 = $1_1 * $1_1;
          $2_1 = $1_1 * $1_1;
          $0_1 = Math_fround($1_1 * -.499999997251031 + 1.0 + $2_1 * .04166662332373906 + $1_1 * $2_1 * ($1_1 * 2.439044879627741e-05 + -.001388676377460993));
          break block5;
         }
         $2_1 = $1_1 * $1_1;
         $4_1 = $2_1 * -$1_1;
         $0_1 = Math_fround($4_1 * ($2_1 * $2_1) * ($2_1 * 2.718311493989822e-06 + -1.9839334836096632e-04) + ($4_1 * ($2_1 * .008333329385889463 + -.16666666641626524) - $1_1));
         break block5;
        }
        $1_1 = $1_1 * $1_1;
        $2_1 = $1_1 * $1_1;
        $0_1 = Math_fround(-Math_fround($1_1 * -.499999997251031 + 1.0 + $2_1 * .04166662332373906 + $1_1 * $2_1 * ($1_1 * 2.439044879627741e-05 + -.001388676377460993)));
        break block5;
       }
       if ($3_1 >>> 0 > 1085271519) {
        break block6
       }
       if (($6_1 | 0) >= 0) {
        $2_1 = $1_1 + -4.71238898038469;
        $1_1 = $2_1 * $2_1;
        $4_1 = $2_1 * $1_1;
        $0_1 = Math_fround($4_1 * ($1_1 * $1_1) * ($1_1 * 2.718311493989822e-06 + -1.9839334836096632e-04) + ($2_1 + $4_1 * ($1_1 * .008333329385889463 + -.16666666641626524)));
        break block5;
       }
       $2_1 = -4.71238898038469 - $1_1;
       $1_1 = $2_1 * $2_1;
       $4_1 = $2_1 * $1_1;
       $0_1 = Math_fround($4_1 * ($1_1 * $1_1) * ($1_1 * 2.718311493989822e-06 + -1.9839334836096632e-04) + ($2_1 + $4_1 * ($1_1 * .008333329385889463 + -.16666666641626524)));
       break block5;
      }
      if ($3_1 >>> 0 > 1075235811) {
       break block7
      }
      if (($6_1 | 0) >= 0) {
       $2_1 = 1.5707963267948966 - $1_1;
       $1_1 = $2_1 * $2_1;
       $4_1 = $2_1 * $1_1;
       $0_1 = Math_fround($4_1 * ($1_1 * $1_1) * ($1_1 * 2.718311493989822e-06 + -1.9839334836096632e-04) + ($2_1 + $4_1 * ($1_1 * .008333329385889463 + -.16666666641626524)));
       break block5;
      }
      $2_1 = $1_1 + 1.5707963267948966;
      $1_1 = $2_1 * $2_1;
      $4_1 = $2_1 * $1_1;
      $0_1 = Math_fround($4_1 * ($1_1 * $1_1) * ($1_1 * 2.718311493989822e-06 + -1.9839334836096632e-04) + ($2_1 + $4_1 * ($1_1 * .008333329385889463 + -.16666666641626524)));
      break block5;
     }
     if ($3_1 >>> 0 >= 964689920) {
      $1_1 = $1_1 * $1_1;
      $2_1 = $1_1 * $1_1;
      $0_1 = Math_fround($1_1 * -.499999997251031 + 1.0 + $2_1 * .04166662332373906 + $1_1 * $2_1 * ($1_1 * 2.439044879627741e-05 + -.001388676377460993));
      break block5;
     }
     HEAPF32[$5_1 + 8 >> 2] = $0_1 + Math_fround(1329227995784915872903807.0e12);
     $0_1 = Math_fround(1.0);
     break block5;
    }
    $1_1 = (($6_1 | 0) >= 0 ? -6.283185307179586 : 6.283185307179586) + $1_1;
    $1_1 = $1_1 * $1_1;
    $2_1 = $1_1 * $1_1;
    $0_1 = Math_fround($1_1 * -.499999997251031 + 1.0 + $2_1 * .04166662332373906 + $1_1 * $2_1 * ($1_1 * 2.439044879627741e-05 + -.001388676377460993));
    break block5;
   }
   $1_1 = (($6_1 | 0) >= 0 ? -3.141592653589793 : 3.141592653589793) + $1_1;
   $1_1 = $1_1 * $1_1;
   $2_1 = $1_1 * $1_1;
   $0_1 = Math_fround(-Math_fround($1_1 * -.499999997251031 + 1.0 + $2_1 * .04166662332373906 + $1_1 * $2_1 * ($1_1 * 2.439044879627741e-05 + -.001388676377460993)));
  }
  global$0 = $5_1 + 16 | 0;
  return $0_1;
 }
 
 function $159($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0;
  $3_1 = __wasm_memory_size() << 16;
  if ($3_1 >>> 0 < $0_1 + $2_1 >>> 0 | $3_1 >>> 0 < $1_1 + $2_1 >>> 0) {
   wasm2js_trap()
  }
  if ($0_1 >>> 0 > $1_1 >>> 0) {
   $4_1 = $2_1 - 1 | 0;
   $2_1 = -1;
   $3_1 = -1;
  } else {
   $3_1 = 1
  }
  while (1) {
   if (($2_1 | 0) != ($4_1 | 0)) {
    HEAP8[$0_1 + $4_1 | 0] = HEAPU8[$1_1 + $4_1 | 0];
    $4_1 = $4_1 + $3_1 | 0;
    continue;
   }
   break;
  };
 }
 
 function $160($0_1, $1_1, $2_1) {
  if ($0_1 + $2_1 >>> 0 > __wasm_memory_size() << 16 >>> 0) {
   wasm2js_trap()
  }
  while (1) {
   if ($2_1) {
    $2_1 = $2_1 - 1 | 0;
    HEAP8[$2_1 + $0_1 | 0] = $1_1;
    continue;
   }
   break;
  };
 }
 
 function _ZN17compiler_builtins3int4udiv10divmod_u6417h6026910b5ed08e40E($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0;
  label$1 : {
   label$2 : {
    label$3 : {
     label$4 : {
      label$5 : {
       label$6 : {
        label$7 : {
         label$9 : {
          label$11 : {
           if ($1_1) {
            $3_1 = $2_1;
            if (!$2_1) {
             break label$11
            }
            break label$9;
           }
           $1_1 = $0_1;
           $0_1 = ($0_1 >>> 0) / ($2_1 >>> 0) | 0;
           __wasm_intrinsics_temp_i64 = $1_1 - Math_imul($0_1, $2_1) | 0;
           __wasm_intrinsics_temp_i64$hi = 0;
           i64toi32_i32$HIGH_BITS = 0;
           return $0_1;
          }
          if (!$0_1) {
           break label$7
          }
          break label$6;
         }
         $2_1 = $3_1 - 1 | 0;
         if (!($2_1 & $3_1)) {
          break label$5
         }
         $6_1 = (Math_clz32($3_1) + 33 | 0) - Math_clz32($1_1) | 0;
         $5_1 = 0 - $6_1 | 0;
         break label$3;
        }
        __wasm_intrinsics_temp_i64 = 0;
        $0_1 = ($1_1 >>> 0) / 0 | 0;
        __wasm_intrinsics_temp_i64$hi = $1_1 - Math_imul($0_1, 0) | 0;
        i64toi32_i32$HIGH_BITS = 0;
        return $0_1;
       }
       $2_1 = 32 - Math_clz32($1_1) | 0;
       if ($2_1 >>> 0 < 31) {
        break label$4
       }
       break label$2;
      }
      __wasm_intrinsics_temp_i64 = $0_1 & $2_1;
      __wasm_intrinsics_temp_i64$hi = 0;
      if (($3_1 | 0) == 1) {
       break label$1
      }
      if ($3_1) {
       $2_1 = 31 - Math_clz32($3_1 - 1 ^ $3_1) | 0
      } else {
       $2_1 = 32
      }
      $3_1 = $2_1 & 31;
      if (($2_1 & 63) >>> 0 >= 32) {
       $2_1 = 0;
       $0_1 = $1_1 >>> $3_1 | 0;
      } else {
       $2_1 = $1_1 >>> $3_1 | 0;
       $0_1 = ((1 << $3_1) - 1 & $1_1) << 32 - $3_1 | $0_1 >>> $3_1;
      }
      i64toi32_i32$HIGH_BITS = $2_1;
      return $0_1;
     }
     $6_1 = $2_1 + 1 | 0;
     $5_1 = 63 - $2_1 | 0;
    }
    $2_1 = $6_1 & 63;
    $4_1 = $2_1 & 31;
    if ($2_1 >>> 0 >= 32) {
     $2_1 = 0;
     $7_1 = $1_1 >>> $4_1 | 0;
    } else {
     $2_1 = $1_1 >>> $4_1 | 0;
     $7_1 = ((1 << $4_1) - 1 & $1_1) << 32 - $4_1 | $0_1 >>> $4_1;
    }
    $5_1 = $5_1 & 63;
    $4_1 = $5_1 & 31;
    if ($5_1 >>> 0 >= 32) {
     $1_1 = $0_1 << $4_1;
     $0_1 = 0;
    } else {
     $1_1 = (1 << $4_1) - 1 & $0_1 >>> 32 - $4_1 | $1_1 << $4_1;
     $0_1 = $0_1 << $4_1;
    }
    if ($6_1) {
     $5_1 = $3_1 - 1 | 0;
     $10_1 = ($5_1 | 0) == -1 ? -1 : 0;
     while (1) {
      $8_1 = $2_1 << 1 | $7_1 >>> 31;
      $2_1 = $7_1 << 1 | $1_1 >>> 31;
      $4_1 = $10_1 - ($8_1 + ($2_1 >>> 0 > $5_1 >>> 0) | 0) >> 31;
      $9_1 = $3_1 & $4_1;
      $7_1 = $2_1 - $9_1 | 0;
      $2_1 = $8_1 - ($2_1 >>> 0 < $9_1 >>> 0) | 0;
      $1_1 = $1_1 << 1 | $0_1 >>> 31;
      $0_1 = $11_1 | $0_1 << 1;
      $8_1 = $4_1 & 1;
      $11_1 = $8_1;
      $6_1 = $6_1 - 1 | 0;
      if ($6_1) {
       continue
      }
      break;
     };
    }
    __wasm_intrinsics_temp_i64 = $7_1;
    __wasm_intrinsics_temp_i64$hi = $2_1;
    i64toi32_i32$HIGH_BITS = $1_1 << 1 | $0_1 >>> 31;
    return $8_1 | $0_1 << 1;
   }
   __wasm_intrinsics_temp_i64 = $0_1;
   __wasm_intrinsics_temp_i64$hi = $1_1;
   $0_1 = 0;
   $1_1 = 0;
  }
  i64toi32_i32$HIGH_BITS = $1_1;
  return $0_1;
 }
 
 function __wasm_ctz_i64($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0;
  if ($0_1 | $1_1) {
   $2_1 = $1_1 - 1 | 0;
   $3_1 = $0_1 - 1 | 0;
   $2_1 = ($3_1 | 0) != -1 ? $2_1 + 1 | 0 : $2_1;
   $3_1 = Math_clz32($0_1 ^ $3_1) + 32 | 0;
   $0_1 = Math_clz32($1_1 ^ $2_1);
   $0_1 = ($0_1 | 0) == 32 ? $3_1 : $0_1;
   $1_1 = 63 - $0_1 | 0;
   i64toi32_i32$HIGH_BITS = 0 - ($0_1 >>> 0 > 63) | 0;
   return $1_1;
  }
  i64toi32_i32$HIGH_BITS = 0;
  return 64;
 }
 
 function __wasm_i64_mul($0_1, $1_1, $2_1, $3_1) {
  var $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0;
  $4_1 = $2_1 >>> 16 | 0;
  $5_1 = $0_1 >>> 16 | 0;
  $9_1 = Math_imul($4_1, $5_1);
  $6_1 = $2_1 & 65535;
  $7_1 = $0_1 & 65535;
  $8_1 = Math_imul($6_1, $7_1);
  $5_1 = ($8_1 >>> 16 | 0) + Math_imul($5_1, $6_1) | 0;
  $4_1 = ($5_1 & 65535) + Math_imul($4_1, $7_1) | 0;
  i64toi32_i32$HIGH_BITS = (Math_imul($1_1, $2_1) + $9_1 | 0) + Math_imul($0_1, $3_1) + ($5_1 >>> 16) + ($4_1 >>> 16) | 0;
  return $8_1 & 65535 | $4_1 << 16;
 }
 
 function __wasm_i64_urem($0_1, $1_1, $2_1) {
  _ZN17compiler_builtins3int4udiv10divmod_u6417h6026910b5ed08e40E($0_1, $1_1, $2_1);
  i64toi32_i32$HIGH_BITS = __wasm_intrinsics_temp_i64$hi;
  return __wasm_intrinsics_temp_i64;
 }
 
 function __wasm_rotl_i32($0_1) {
  var $1_1 = 0;
  $1_1 = $0_1 & 31;
  $0_1 = 0 - $0_1 & 31;
  return (-1 >>> $1_1 & -2) << $1_1 | (-1 << $0_1 & -2) >>> $0_1;
 }
 
 function __wasm_rotl_i64($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0;
  $6_1 = $2_1 & 63;
  $5_1 = $6_1;
  $4_1 = $5_1 & 31;
  if ($5_1 >>> 0 >= 32) {
   $5_1 = -1 >>> $4_1 | 0
  } else {
   $3_1 = -1 >>> $4_1 | 0;
   $5_1 = $3_1 | (1 << $4_1) - 1 << 32 - $4_1;
  }
  $5_1 = $5_1 & $0_1;
  $3_1 = $1_1 & $3_1;
  $4_1 = $6_1 & 31;
  if ($6_1 >>> 0 >= 32) {
   $3_1 = $5_1 << $4_1;
   $6_1 = 0;
  } else {
   $3_1 = (1 << $4_1) - 1 & $5_1 >>> 32 - $4_1 | $3_1 << $4_1;
   $6_1 = $5_1 << $4_1;
  }
  $5_1 = $3_1;
  $4_1 = 0 - $2_1 & 63;
  $3_1 = $4_1 & 31;
  if ($4_1 >>> 0 >= 32) {
   $3_1 = -1 << $3_1;
   $2_1 = 0;
  } else {
   $2_1 = -1 << $3_1;
   $3_1 = $2_1 | (1 << $3_1) - 1 & -1 >>> 32 - $3_1;
  }
  $0_1 = $2_1 & $0_1;
  $1_1 = $1_1 & $3_1;
  $3_1 = $4_1 & 31;
  if ($4_1 >>> 0 >= 32) {
   $2_1 = 0;
   $0_1 = $1_1 >>> $3_1 | 0;
  } else {
   $2_1 = $1_1 >>> $3_1 | 0;
   $0_1 = ((1 << $3_1) - 1 & $1_1) << 32 - $3_1 | $0_1 >>> $3_1;
  }
  $0_1 = $0_1 | $6_1;
  i64toi32_i32$HIGH_BITS = $2_1 | $5_1;
  return $0_1;
 }
 
 bufferView = HEAPU8;
 initActiveSegments(imports);
 var FUNCTION_TABLE = [null, $114, $149, $143, $151, $76, $91, $106, $89, $109, $108, $113, $107, $105, $103, $104, $89, $102, $111, $110, $112, $101, $100, $89, $124, $123, $125, $122, $144, $145, $114, $150];
 function __wasm_memory_size() {
  return buffer.byteLength >> 16;
 }
 
 function __wasm_memory_grow(pagesToAdd) {
  pagesToAdd = pagesToAdd | 0;
  var oldPages = __wasm_memory_size() | 0;
  var newPages = oldPages + pagesToAdd | 0;
  if ((oldPages < newPages) && (newPages < 65536)) {
   var newBuffer = new ArrayBuffer(newPages << 16);
   var newHEAP8 = new Int8Array(newBuffer);
   newHEAP8.set(HEAP8);
   HEAP8 = new Int8Array(newBuffer);
   HEAP16 = new Int16Array(newBuffer);
   HEAP32 = new Int32Array(newBuffer);
   HEAPU8 = new Uint8Array(newBuffer);
   HEAPU16 = new Uint16Array(newBuffer);
   HEAPU32 = new Uint32Array(newBuffer);
   HEAPF32 = new Float32Array(newBuffer);
   HEAPF64 = new Float64Array(newBuffer);
   buffer = newBuffer;
   bufferView = HEAPU8;
  }
  return oldPages;
 }
 
 return {
  "memory": Object.create(Object.prototype, {
   "grow": {
    "value": __wasm_memory_grow
   }, 
   "buffer": {
    "get": function () {
     return buffer;
    }
    
   }
  }), 
  "pe_create": $78, 
  "pe_debug": $79, 
  "pe_destroy": $80, 
  "pe_out_len": $81, 
  "pe_out_ptr": $82, 
  "pe_snapshot": $83, 
  "pe_step": $84, 
  "pe_teleport": $85, 
  "pe_version": $86
 };
}

var retasmFunc = asmFunc({
});
export var memory = retasmFunc.memory;
export var pe_create = retasmFunc.pe_create;
export var pe_debug = retasmFunc.pe_debug;
export var pe_destroy = retasmFunc.pe_destroy;
export var pe_out_len = retasmFunc.pe_out_len;
export var pe_out_ptr = retasmFunc.pe_out_ptr;
export var pe_snapshot = retasmFunc.pe_snapshot;
export var pe_step = retasmFunc.pe_step;
export var pe_teleport = retasmFunc.pe_teleport;
export var pe_version = retasmFunc.pe_version;
