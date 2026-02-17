const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

const supabase = createClient(supabaseUrl, supabaseKey);

async function listTables() {
    console.log('🔍 Listing tables...');
    const { data, error } = await supabase
        .from('admin_db')
        .select('*')
        .limit(1);

    if (error) {
        console.log('❌ Error accessing admin_db:', error.message);
    } else {
        console.log('✅ admin_db is accessible');
    }

    const { data: students, error: studentError } = await supabase
        .from('student_db')
        .select('*')
        .limit(1);

    if (studentError) {
        console.log('❌ Error accessing student_db:', studentError.message);
    } else {
        console.log('✅ student_db is accessible');
    }
}

listTables();
