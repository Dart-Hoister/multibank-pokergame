// Safe runtime polyfill
if (typeof window !== 'undefined' && typeof window.process === 'undefined') {
  window.process = { env: {} };
}

const config = {
  isProduction: process.env.NODE_ENV === 'production',
  socketURI: process.env.REACT_APP_SOCKET_URI || `http://${window.location.hostname}:7777`,
};

export default config;

/* const config = {
  isProduction: process.env.NODE_ENV === 'production',
  contentfulSpaceId: process.env.REACT_APP_CONTENTFUL_SPACE_ID,
  contentfulAccessToken: process.env.REACT_APP_CONTENTFUL_ACCESS_TOKEN,
  socketURI:
    process.env.NODE_ENV === 'production'
      ? process.env.REACT_APP_SERVER_URI
      : `http://${window.location.hostname}:7777/`,
};

export default config;*/