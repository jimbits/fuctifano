export interface EmailFormData {
    userName: string;
    userEmail: string;
    message: string;
}

export interface EmailJSResponse {
    status: number;
    text: string;
}