export interface Tutor{
    id: number;
    firstname: string;
    lastname: string;
    email: string;
    password: string;
    dateJoined: Date;
    selections: number;
    // applications: Array<ApplyForm>;
}