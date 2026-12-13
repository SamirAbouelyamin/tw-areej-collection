
import { defineConfig } from "vite";
import {
  sallaBuildPlugin,
  sallaTransformPlugin,
  sallaDemoPlugin
} from "@salla.sa/twilight-bundles/vite-plugins";

const fixSallaDemoFsPath = {
  name: "fix-salla-demo-fs-path",
  enforce: "pre" as const,

  configureServer(server: any) {
    server.middlewares.use((req: any, _res: any, next: any) => {
      if (req.url) {
        req.url = req.url.replace(
          /^\/@fs(?=[A-Za-z]:\/)/,
          "/@fs/"
        );
      }

      next();
    });
  }
};

export default defineConfig({
  plugins: [
    fixSallaDemoFsPath,
    sallaTransformPlugin(),
    sallaBuildPlugin(),
    sallaDemoPlugin({
      components:  [  "creed-header",,"creed-aventus", "creed-gallery","creed-features","creed-notes","creed-about","creed-marquee","creed-stats","creed-contact","creed-footer"]
    })
  ]
});
