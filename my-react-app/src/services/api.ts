import axios from 'axios';
import { Tutor, Lecturer, ApplyForm, Job, Course } from '../types/user';

const API_BASE_URL = "http://localhost:3001/api";

interface LoginCredentials {
    email: string;
    password: string;
    loginType?: 'lecturer' | 'tutor';
}

interface LoginResponse {
    user: Tutor | Lecturer | null;
    userType: 'lecturer' | 'tutor';
}

export const userService = {
    login: async (credentials: LoginCredentials): Promise<LoginResponse> => {
        const response = await axios.post(`${API_BASE_URL}/auth/login`, credentials);
        return response.data;
    }
}

export const applicationService = {
    getAllApplications: async() : Promise<Array<ApplyForm>> =>{
        const {data} = await axios.get(`${API_BASE_URL}/application`);
        return data;
    },
    getApplicationById: async(id: string) : Promise<ApplyForm> =>{
        const {data} = await axios.get(`${API_BASE_URL}/application/${id}`);
        return data;
    },
    createApplication: async(application: Partial<ApplyForm>): Promise<ApplyForm> =>{
        // Convert courses to courseIds for the backend
        const applicationData = {
            ...application,
            courseIds: application.courses?.map(course => course.id) || []
        };
        // Remove courses from the payload as backend expects courseIds
        delete applicationData.courses;
        
        const {data} = await axios.post(`${API_BASE_URL}/application`, applicationData);
        return data;
    },
    updateApplication: async(id: string, application: Partial<ApplyForm>): Promise<ApplyForm> =>{
        const {data} = await axios.put(`${API_BASE_URL}/application/${id}`,application);
        return data;
    },
    updateComments: async(id: string, comments: string) => {
        const {data} = await axios.put(`${API_BASE_URL}/application/${id}/comments`, { comments });
        return data;
    },
    acceptApplication: async(id: string) => {
        const {data} = await axios.put(`${API_BASE_URL}/application/${id}/accept`);
        return data;
    },
    rejectApplication: async(id: string) => {
        const {data} = await axios.put(`${API_BASE_URL}/application/${id}/reject`);
        return data;
    },
    assosiateWithTutor: async(id: string, tutorId: string) =>{
        await axios.put(`${API_BASE_URL}/application/${id}/tutor/${tutorId}`);
    },
    assosiateWithJob: async(id: string, jobId: string)=>{
        await axios.put(`${API_BASE_URL}/application/${id}/job/${jobId}`);
    }
}

export const jobServices = {
    getAllJobs: async() : Promise<Array<Job>> =>{
        const {data} = await axios.get(`${API_BASE_URL}/job`);
        return data;
    },
    getJobById: async(id: string) : Promise<Job> =>{
        const {data} = await axios.get(`${API_BASE_URL}/job/${id}`);
        return data;
    },
    createJob: async(job: Partial<Job>) : Promise<Job> =>{
        const {data} = await axios.post(`${API_BASE_URL}/job`, job);
        return data;
    },
    updateJob: async(id: string, job: Partial<Job>) : Promise<Job> =>{
        const {data} = await axios.put(`${API_BASE_URL}/job/${id}`, job);
        return data;
    },
    updateRanking: async(id: string, ranking: Array<number>) => {
        const {data} = await axios.put(`${API_BASE_URL}/job/${id}/ranking`, { ranking });
        return data;
    },
    attachToLecturer: async(id: string, lecturerId: string) =>{
        await axios.put(`${API_BASE_URL}/job/${id}/lecturer/${lecturerId}`);
    },
    deleteJob: async(id: string) =>{
        await axios.delete(`${API_BASE_URL}/job/${id}`);
    },
    getJobApplicants: async(jobId: string) : Promise<Array<ApplyForm>> =>{
        const {data} = await axios.get(`${API_BASE_URL}/job/${jobId}/applications`);
        return data;
    },
    updateApplicationStatus: async(jobId: string, applicationId: string, status: string) =>{
        await axios.put(`${API_BASE_URL}/job/${jobId}/application/${applicationId}/status`, { status });
    }
}

export const LecturerService = {
    getAllLecturers: async() : Promise<Array<Lecturer>> =>{
        const {data} = await axios.get(`${API_BASE_URL}/lecturer`);
        return data;
    },
    getLecturerById: async(id: string) : Promise<Lecturer> =>{
        const {data} = await axios.get(`${API_BASE_URL}/lecturer/${id}`);
        return data;
    },
    createLecturer: async(lecturer: Partial<Lecturer>) =>{
        await axios.post(`${API_BASE_URL}/lecturer`, lecturer);
    },
    getJobs: async(id: string) : Promise<Array<Job>> =>{
        const {data} = await axios.get(`${API_BASE_URL}/lecturer/${id}/jobs`);
        return data;
    },
    getCourses: async(id: string) : Promise<Array<Course>> =>{
        const {data} = await axios.get(`${API_BASE_URL}/lecturer/${id}/courses`);
        return data;
    },
    createAndAttachCourse: async(id: string, courseName: string, courseCode: string) : Promise<Course> =>{
        const {data} = await axios.post(`${API_BASE_URL}/lecturer/${id}/courses`, {
            courseName: courseName.trim(),
            courseCode: courseCode.trim()
        });
        return data;
    },
    removeCourse: async(id: string, courseId: number) =>{
        await axios.delete(`${API_BASE_URL}/lecturer/${id}/courses/${courseId}`);
    }
}

export const TutorService = {
    getAllTutors: async() : Promise<Array<Tutor>> =>{
        const {data} = await axios.get(`${API_BASE_URL}/tutor`);
        return data;
    },
    getTutorById: async(id: string) : Promise<Tutor> =>{
        const {data} = await axios.get(`${API_BASE_URL}/tutor/${id}`);
        return data;
    },
    createTutor: async(tutor: Partial<Tutor>) =>{
        const {data} = await axios.post(`${API_BASE_URL}/api/tutor`, tutor);
        return data
    },
    updateTutor: async(id: string, tutor: Partial<Tutor>) : Promise<Tutor> =>{
        const {data} = await axios.put(`${API_BASE_URL}/tutor/${id}`, tutor);
        return data;
    },
    getApplications: async(id: string) : Promise<Array<ApplyForm>> =>{
        const {data} = await axios.get(`${API_BASE_URL}/tutor/${id}/applications`);
        return data;
    }
}

export const CourseService = {
    getAllCourses: async(): Promise<Array<Course>> => {
        const {data} = await axios.get(`${API_BASE_URL}/course`);
        return data;
    },
    getCourseById: async(id: string): Promise<Course> => {
        const {data} = await axios.get(`${API_BASE_URL}/course/${id}`);
        return data;
    },
    createCourse: async(course: Partial<Course>): Promise<Course> => {
        const {data} = await axios.post(`${API_BASE_URL}/course`, course);
        return data;
    },
    updateCourse: async(id: string, course: Partial<Course>): Promise<Course> => {
        const {data} = await axios.put(`${API_BASE_URL}/course/${id}`, course);
        return data;
    },
    deleteCourse: async(id: string) => {
        await axios.delete(`${API_BASE_URL}/course/${id}`);
    }
}