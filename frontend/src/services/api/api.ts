import { Tutor } from "@/types/tutor";
import axios from "axios";

const API_BASE_URL = "http://localhost:5152";

interface LoginCredentials{
    email: string;
    password: string;
    LoginType?: 'lecturer' | 'tutor';
}

interface LoginResponse{
    user: Tutor | null;
    userType: 'lecturer' | 'tutor'
}

export const userService = {
    login : async(credentials : LoginCredentials): Promise<LoginResponse> =>{
        const response = await axios.post(`${API_BASE_URL}/api/auth/login`)
        return response.data;
    }
}

export const TutorService = {
    async getAllTutors() : Promise<Array<Tutor>>{
        const {data} = await axios.get(`${API_BASE_URL}/api/tutors`);
        return data;
    },

    async getTutorById(id:string) : Promise<Tutor>{
        const {data} = await axios.get(`${API_BASE_URL}/api/tutors/${id}`)
        return data;
    },
    async createTutor(tutor: Partial<Tutor>){
        const {data} = await axios.post(`${API_BASE_URL}/api/tutors`, tutor);
        return data;
    },
    async updateTutor(id: string, tutor: Partial<Tutor>){
        const {data} = await axios.put(`${API_BASE_URL}/api/tutors`, tutor);
        return data;
    },
    async getApplications(id: string){
        const {data} = await axios.get(`${API_BASE_URL}/api/tutors/${id}/applications`);
        return data;
    }

}
