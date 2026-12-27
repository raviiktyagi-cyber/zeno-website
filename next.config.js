module.exports = {
  async redirects() {
    // The affiliate page is closed for now. Old links go to the home page.
    return [{ source: '/affiliate', destination: '/', permanent: false }];
  },
};
