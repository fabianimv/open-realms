import ExpoModulesCore

public class PlomeroRustModule: Module {
  public func definition() -> ModuleDefinition {
    Name("PlomeroRust")

    Function("engineVersion") { () -> String in
      guard let cStr = plomero_engine_version() else {
        return "plomero-rust unknown"
      }
      return String(cString: cStr)
    }

    Function("cityCreate") { () -> Double in
      return Double(plomero_city_create())
    }

    Function("cityDestroy") { (handle: Double) in
      plomero_city_destroy(UInt64(handle))
    }

    Function("cityStep") { (handle: Double, inputBits: Int, viewW: Double, viewH: Double) -> String in
      guard let ptr = plomero_city_step(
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
  }
}
