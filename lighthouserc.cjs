module.exports = {
  ci: {
    collect: {
      staticDistDir: "./dist",
      url: [
        "http://localhost/index.html",
        "http://localhost/facade-monocouche/index.html",
        "http://localhost/maconnerie-chef-chantier/index.html",
        "http://localhost/platre-projete/index.html",
        "http://localhost/wilaya/constantine/index.html",
        "http://localhost/wilaya/mila/index.html",
        "http://localhost/realisations/index.html",
        "http://localhost/a-propos/index.html",
        "http://localhost/ar/index.html",
        "http://localhost/ar/facade-monocouche/index.html",
      ],
      numberOfRuns: 1,
      settings: {
        preset: "desktop",
      },
    },
    assert: {
      preset: "lighthouse:recommended",
      assertions: {
        "categories:performance": ["warn", { minScore: 0.9 }],
        "categories:accessibility": ["error", { minScore: 0.9 }],
        "categories:best-practices": ["warn", { minScore: 0.9 }],
        "categories:seo": ["error", { minScore: 0.95 }],
        "csp-xss": "off",
        "unused-javascript": "off",
        "uses-long-cache-ttl": "off",
        "meta-description": "off",
      },
    },
    upload: {
      target: "temporary-public-storage",
    },
  },
};
