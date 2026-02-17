const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

const supabase = createClient(supabaseUrl, supabaseKey);

async function checkEvents() {
    console.log('🔍 Checking ALL columns in comp_db...');
    const { data, error } = await supabase
        .from('comp_db')
        .select('*');

    if (error) {
        console.error('❌ Error:', error.message);
    } else {
        console.log(`✅ Found ${data.length} events:`);
        console.log(JSON.stringify(data, null, 2));
    }
}

checkEvents();
