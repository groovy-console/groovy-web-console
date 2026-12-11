// These constants will be set via the webpack DefinePlugin
// You also need to add them to eslint.config.js
/* eslint-disable no-unused-vars */
declare const GROOVY_CONSOLE_SERVICE_URL: string
declare const GITHUB_ACCESS_SERVICE_URL: string
declare const LOCAL_DEVELOPMENT: boolean

// Stylesheets are handled by the bundler
declare module '*.scss'
