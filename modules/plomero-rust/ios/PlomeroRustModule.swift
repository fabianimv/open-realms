import ExpoModulesCore

public class PlomeroRustModule: Module {
  public func definition() -> ModuleDefinition {
    Name("PlomeroRust")

    Function("engineVersion") { () -> String in
      guard let cStr = plomero_engine_version() else {
        return "plomero-reinos-rust unknown"
      }
      return String(cString: cStr)
    }

    Function("realmCreate") { (levelIndex: Int) -> Double in
      return Double(plomero_realm_create(UInt32(max(0, levelIndex))))
    }

    Function("realmDestroy") { (handle: Double) in
      plomero_realm_destroy(UInt64(handle))
    }

    Function("realmSnapshot") { (handle: Double) -> String in
      guard let ptr = plomero_realm_snapshot(UInt64(handle)) else {
        return "{}"
      }
      defer { plomero_string_free(ptr) }
      return String(cString: ptr)
    }

    Function("realmStep") { (handle: Double, inputBits: Int, viewW: Double, viewH: Double) -> String in
      guard let ptr = plomero_realm_step(
        UInt64(handle),
        UInt32(max(0, inputBits)),
        Float(viewW),
        Float(viewH)
      ) else {
        return "{}"
      }
      defer { plomero_string_free(ptr) }
      return String(cString: ptr)
    }

    Function("realmTeleport") { (handle: Double, shrineIndex: Int) -> Bool in
      return plomero_realm_teleport(UInt64(handle), UInt32(max(0, shrineIndex))) == 1
    }

    Function("realmSave") { (handle: Double) -> String in
      guard let ptr = plomero_realm_save(UInt64(handle)) else {
        return ""
      }
      defer { plomero_string_free(ptr) }
      return String(cString: ptr)
    }

    Function("realmLoad") { (handle: Double, data: String) -> Bool in
      return data.withCString { plomero_realm_load(UInt64(handle), $0) } == 1
    }
  }
}
