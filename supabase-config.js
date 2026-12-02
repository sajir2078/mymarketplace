
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const SUPABASE_URL = 'https://ngsspeysfbmmhwshnlmq.supabase.co';

const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_dSYIJaN93JStWDoAjPVYmw_6DDF0cn1';

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);
