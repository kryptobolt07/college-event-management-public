export interface Student {
    student_id: string;
    competition_id?: string;
    competition?: string;
    student_name: string;
    student_sapid: string;
    student_depart?: string;
    student_gmail: string;
    student_pass: string;
    created_at?: string;
}

export interface Competition {
    comp_id: string;
    comp_name: string;
    comp_type?: string;
    comp_hours?: number;
    comp_method?: string;
    event_date?: string;
    start_time?: string;
    end_time?: string;
    description?: string;
    created_at?: string;
}


export interface Admin {
    admin_id: string;
    student_id?: string;
    admin_dept?: string;
    admin_name: string;
    admin_gmail: string;
    created_at?: string;
}
