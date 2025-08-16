// src/pages/_app.js
import '../../public/css/main.css'; // Your global CSS
import "../../public/css/admin.css"; // make sure you have this CSS file
import { supabase } from '../lib/supabaseClient';

export default function App({ Component, pageProps }) {
  return <Component {...pageProps} supabase={supabase} />;
}
