Pod::Spec.new do |s|
  s.name           = 'PlomeroRust'
  s.version        = '0.1.0'
  s.summary        = 'Native Rust 60Hz game engine module for Super Plomero Bros'
  s.description    = 'Bridges rust/plomero-engine C-ABI static library into Expo / React Native via Expo Modules.'
  s.author         = 'Super Plomero Bros'
  s.homepage       = 'https://github.com/fabianimv/super-mario-bros-clone'
  s.platforms      = { :ios => '15.1' }
  s.source         = { :git => '' }
  s.static_framework = true

  s.dependency 'ExpoModulesCore'

  s.source_files = 'ios/**/*.{h,m,mm,swift}'
  s.public_header_files = 'ios/plomero_engine.h'
  s.preserve_paths = 'ios/lib/**/*'

  s.pod_target_xcconfig = {
    'DEFINES_MODULE' => 'YES',
    'SWIFT_COMPILATION_MODE' => 'wholemodule',
    'HEADER_SEARCH_PATHS' => '"$(PODS_TARGET_SRCROOT)/ios"',
    'LIBRARY_SEARCH_PATHS[sdk=iphoneos*]' => '"$(PODS_TARGET_SRCROOT)/ios/lib/ios"',
    'LIBRARY_SEARCH_PATHS[sdk=iphonesimulator*]' => '"$(PODS_TARGET_SRCROOT)/ios/lib/sim"',
    'OTHER_LDFLAGS' => '-lplomero_engine'
  }
end
