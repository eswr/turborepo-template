const path = require("path");
const { getDefaultConfig } = require("expo/metro-config");

const projectRoot = __dirname;
const workspaceRoot = path.resolve(projectRoot, "../..");

const config = getDefaultConfig(projectRoot);

// Allow Metro to resolve workspace packages (e.g. @jukebox/ui)
config.watchFolders = [workspaceRoot];
config.resolver.nodeModulesPaths = [
  path.resolve(projectRoot, "node_modules"),
  path.resolve(workspaceRoot, "node_modules"),
];
config.resolver.disableHierarchicalLookup = true;
config.resolver.extraNodeModules = {
  "@": path.resolve(workspaceRoot, "packages/ui/src"),
  "@jukebox/ui": path.resolve(workspaceRoot, "packages/ui"),
  "@acme/shared": path.resolve(workspaceRoot, "packages/shared"),
  "@acme/supabase-types": path.resolve(workspaceRoot, "packages/supabase-types"),
};
config.resolver.unstable_enableSymlinks = true;

module.exports = config;
