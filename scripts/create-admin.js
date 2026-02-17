// Script to create an admin user in the database
// This version uses the service role key to bypass RLS
// Usage: node scripts/create-admin-service.js

const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

// Try service key first, fall back to anon key
const supabaseKey = supabaseServiceKey || supabaseAnonKey;

if (!supabaseUrl || !supabaseKey) {
    console.error('❌ Error: Missing Supabase credentials in .env.local');
    console.error('Make sure these are set:');
    console.error('  - NEXT_PUBLIC_SUPABASE_URL');
    console.error('  - SUPABASE_SERVICE_ROLE_KEY (recommended) or');
    console.error('  - NEXT_PUBLIC_SUPABASE_ANON_KEY');
    process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function createAdmin() {
    console.log('🔧 Creating admin user in database...\n');

    // Customize these values as needed
    const adminData = {
        admin_name: 'Admin Name',
        admin_gmail: 'admin@example.com',
        admin_dept: 'IT Department'
    };

    console.log('📝 Admin details:');
    console.log(`   Name: ${adminData.admin_name}`);
    console.log(`   Email: ${adminData.admin_gmail}`);
    console.log(`   Department: ${adminData.admin_dept}\n`);

    try {
        // First, check if admin already exists
        const { data: existing } = await supabase
            .from('admin_db')
            .select('admin_gmail')
            .eq('admin_gmail', adminData.admin_gmail)
            .single();

        if (existing) {
            console.log('ℹ️  Admin with this email already exists!');
            console.log('📧 Email:', adminData.admin_gmail);
            console.log('\n✅ You can use this email to log in as admin.');
            return;
        }

        // Insert into admin_db
        const { data, error } = await supabase
            .from('admin_db')
            .insert([adminData])
            .select();

        if (error) {
            console.error('❌ Error creating admin:', error.message);
            console.error('\n🔍 Common issues:');
            console.error('1. The admin_db table might not exist yet');
            console.error('   → Run the SQL schema from DATABASE_SCHEMA.md in Supabase SQL Editor');
            console.error('2. Row Level Security (RLS) is blocking the insert');
            console.error('   → Add SUPABASE_SERVICE_ROLE_KEY to .env.local');
            console.error('   → Or disable RLS temporarily on admin_db table');
            console.error('\n💡 Alternative: Use Supabase Dashboard → Table Editor → admin_db → Insert Row');
            process.exit(1);
        }

        console.log('✅ Admin user created successfully in database!');
        console.log('📊 Data:', data);
        console.log('\n🎯 Next steps:');
        console.log('1. Create this user account in Supabase Auth:');
        console.log('   - Go to: https://supabase.com/dashboard');
        console.log('   - Navigate to: Authentication → Users');
        console.log('   - Click: "Add User"');
        console.log(`   - Email: ${adminData.admin_gmail}`);
        console.log('   - Password: (choose a secure password, e.g., Admin123!)');
        console.log('   - Click: "Create User"');
        console.log('\n2. Test the login:');
        console.log('   - Go to: http://localhost:3000/login');
        console.log(`   - Email: ${adminData.admin_gmail}`);
        console.log('   - Password: (the password you set)');
        console.log('   - You should see: "Welcome admin! Redirecting..."');
        console.log('   - You should be redirected to: /admin dashboard\n');

    } catch (err) {
        console.error('❌ Unexpected error:', err);
        process.exit(1);
    }
}

createAdmin();
