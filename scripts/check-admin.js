// Debug script to check if an email is in admin_db
// Usage: node scripts/check-admin.js your@email.com

const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
    console.error('❌ Error: Missing Supabase credentials');
    process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function checkAdmin() {
    const email = process.argv[2];

    if (!email) {
        console.error('❌ Please provide an email address');
        console.log('Usage: node scripts/check-admin.js your@email.com');
        process.exit(1);
    }

    console.log(`🔍 Checking if "${email}" is an admin...\n`);

    try {
        // Check admin_db table
        const { data: adminData, error: adminError } = await supabase
            .from('admin_db')
            .select('*')
            .eq('admin_gmail', email);

        if (adminError) {
            console.error('❌ Error querying admin_db:', adminError.message);
            console.log('\n💡 This might mean:');
            console.log('   - The admin_db table does not exist');
            console.log('   - RLS policies are blocking the query');
            console.log('\n🔧 Solution: Run the SQL from DATABASE_SCHEMA.md');
            process.exit(1);
        }

        console.log('📊 Query result:');
        console.log('   Rows found:', adminData?.length || 0);

        if (adminData && adminData.length > 0) {
            console.log('\n✅ YES - This email IS in admin_db!');
            console.log('\n📝 Admin details:');
            adminData.forEach((admin, index) => {
                console.log(`\n   Admin ${index + 1}:`);
                console.log(`   - Name: ${admin.admin_name}`);
                console.log(`   - Email: ${admin.admin_gmail}`);
                console.log(`   - Department: ${admin.admin_dept}`);
                console.log(`   - Created: ${admin.created_at}`);
            });

            console.log('\n🎯 This user SHOULD be redirected to /admin');
            console.log('\n🔍 If still redirected to /student, check:');
            console.log('   1. Clear browser cache and cookies');
            console.log('   2. Sign out completely and sign in again');
            console.log('   3. Check browser console for errors');
            console.log('   4. Verify middleware.ts is running (restart dev server)');
        } else {
            console.log('\n❌ NO - This email is NOT in admin_db');
            console.log('\n🔧 To make this user an admin, run:');
            console.log('\nOPTION 1: Supabase Dashboard');
            console.log('   - Go to Table Editor → admin_db → Insert row');
            console.log(`   - admin_gmail: ${email}`);
            console.log('   - admin_name: (your name)');
            console.log('   - admin_dept: (your department)');
            console.log('\nOPTION 2: SQL Editor');
            console.log(`   INSERT INTO admin_db (admin_name, admin_gmail, admin_dept)`);
            console.log(`   VALUES ('Your Name', '${email}', 'Your Department');`);
        }

        // Also check all admins in the table
        console.log('\n\n📋 All admins in database:');
        const { data: allAdmins } = await supabase
            .from('admin_db')
            .select('admin_gmail, admin_name');

        if (allAdmins && allAdmins.length > 0) {
            allAdmins.forEach((admin, index) => {
                console.log(`   ${index + 1}. ${admin.admin_gmail} (${admin.admin_name})`);
            });
        } else {
            console.log('   (No admins found in database)');
        }

    } catch (err) {
        console.error('❌ Unexpected error:', err);
    }
}

checkAdmin();
