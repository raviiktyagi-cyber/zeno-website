module.exports = {
  async headers() {
    // Videos stay in the browser for a week. Give a changed video a new file name.
    return [{ source: '/videos/:file*', headers: [{ key: 'Cache-Control', value: 'public, max-age=604800' }] }];
  },
  async redirects() {
    // The affiliate page is closed for now. Old links go to the home page.
    return [{ source: '/affiliate', destination: '/', permanent: false }];
  },
};
