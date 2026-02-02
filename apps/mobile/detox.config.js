/** @type {Detox.DetoxConfig} */
module.exports = {
  testRunner: {
    args: {
      $0: "jest",
      config: "jest.e2e.config.js",
      _: ["e2e", "--runInBand"],
    },
    jest: {
      setupTimeout: 120000,
    },
  },
  apps: {
    "ios.debug": {
      type: "ios.app",
      // Expo prebuild generates ios/jukebox.xcworkspace + scheme "jukebox"
      binaryPath: "ios/build/Build/Products/Debug-iphonesimulator/jukebox.app",
      build: [
        // Ensure native project exists + pods are installed
        "LANG=en_US.UTF-8 LC_ALL=en_US.UTF-8 bunx expo prebuild --platform ios --no-install",
        "cd ios && LANG=en_US.UTF-8 LC_ALL=en_US.UTF-8 pod install --repo-update --ansi",
        // Build simulator app
        "xcodebuild -workspace jukebox.xcworkspace -scheme jukebox -configuration Debug -sdk iphonesimulator -derivedDataPath build",
      ].join(" && "),
    },
  },
  devices: {
    simulator: {
      type: "ios.simulator",
      device: {
        type: "iPhone 16e",
      },
    },
  },
  configurations: {
    "ios.sim.debug": {
      device: "simulator",
      app: "ios.debug",
    },
  },
  // Behavior settings to handle system dialogs
  behavior: {
    init: {
      exposeGlobals: true,
    },
    cleanup: {
      shutdownDevice: false,
    },
  },
};
