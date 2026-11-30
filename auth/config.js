/* Maskinenoter: Supabase-opsætning.
   Indsæt Project URL og anon (public) key fra Supabase: Project Settings > API.
   Så længe de to felter er tomme, er login slået fra, og siden virker som før.
   Anon-nøglen må gerne være offentlig: adgangen styres af reglerne i supabase/schema.sql. */
window.MN_AUTH = {
  url: "",      // fx "https://abcdefghijklm.supabase.co"
  anonKey: "",  // den lange nøgle der starter med "eyJ" eller "sb_publishable_"
};
