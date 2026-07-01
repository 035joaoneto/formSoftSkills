import { createClient } from "https://esm.sh/@supabase/supabase-js@2"


const supabase = createClient(
  Deno.env.get("SUPABASE_URL")!,
  Deno.env.get("SUPABASE_ANON_KEY")!
)

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

Deno.serve(async (req) => {
  const type = req.method
  if (type === 'OPTIONS') {
    return Response.json(
      {status: 'ok'},
      {headers: corsHeaders}
    )
  }
  if (type === 'POST') {
    const body = await req.json()
    const { data, error } = await supabase
    .from("respostas")
    .insert(body)
    .select()
    if (error) {
      return Response.json(
        {status: 'erro', erro: error},
        {headers: corsHeaders}
      )
    }
    return Response.json(
      {status: 'sucess', data: data},
      {headers: corsHeaders}
    )
  }
})