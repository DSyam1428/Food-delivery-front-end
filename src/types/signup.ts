export interface ISignup {
    name: string;
    email: string;
    password: string; 
    confirmPassword: string;
    phone?: string;
    address?: string;
    city?: string;
    state?: string;
    postalcode?: string;
    country?: string;
    image?: string;
}