// /** @type {import('tailwindcss').Config} */
// export default {
//   content: [
//     "./index.html",
//     "./src/**/*.{js,ts,jsx,tsx}",
//   ],
//   theme: {
//     extend: {},
//   },
//   plugins: [],
// }

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  // important:'#root',
  blocklist: [
    // 'collapse',
  ],
  safelist:[
    // 'text-center',
  ],
  mode: "jit",
  theme: {
    extend: {},
    container:{
      center:true,
      padding:"1rem"
    },
    screens: {
      s:"320px",
      xs: "480px",
      ss: "620px",
      sm: "768px",
      mm: "1024px",
      md: "1280px",
      lg: "1366px",
      xl: "1440px",
      xxl:"1920px" 
    },
  },
  plugins: [],
}