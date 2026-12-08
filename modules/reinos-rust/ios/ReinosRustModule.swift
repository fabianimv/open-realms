import ExpoModulesCore

public class ReinosRustModule: Module {
  public func definition() -> ModuleDefinition {
    Name("ReinosRust")

    Function("engineVersion") { () -> String in
      guard let cStr = reinos_engine_version() else {
        return "reinos-abiertos-rust unknown"
      }
      return String(cString: cStr)
    }

    Function("realmCreate") { (levelIndex: Int) -> Double in
      return Double(reinos_realm_create(UInt32(max(0, levelIndex))))
    }

    Function("realmDestroy") { (handle: Double) in
      reinos_realm_destroy(UInt64(handle))
    }

    Function("realmSnapshot") { (handle: Double) -> String in
      guard let ptr = reinos_realm_snapshot(UInt64(handle)) else {
        return "{}"
      }
      defer { reinos_string_free(ptr) }
      return String(cString: ptr)
    }

    Function("realmStep") { (handle: Double, inputBits: Int, viewW: Double, viewH: Double) -> String in
      guard let ptr = reinos_realm_step(
        UInt64(handle),
        UInt32(max(0, inputBits)),
        Float(viewW),
        Float(viewH)
      ) else {
        return "{}"
      }
      defer { reinos_string_free(ptr) }
      return String(cString: ptr)
    }

    Function("realmTeleport") { (handle: Double, shrineIndex: Int) -> Bool in
      return reinos_realm_teleport(UInt64(handle), UInt32(max(0, shrineIndex))) == 1
    }

    Function("realmSave") { (handle: Double) -> String in
      guard let ptr = reinos_realm_save(UInt64(handle)) else {
        return ""
      }
      defer { reinos_string_free(ptr) }
      return String(cString: ptr)
    }

    Function("realmLoad") { (handle: Double, data: String) -> Bool in
      return data.withCString { reinos_realm_load(UInt64(handle), $0) } == 1
    }
  }
}
