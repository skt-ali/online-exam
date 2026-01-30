import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

export const apiClient = axios.create({
  baseURL: API_URL,
});

// Add token to headers
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authService = {
  login: (email: string, password: string) =>
    apiClient.post('/auth/login', { email, password }),
  register: (name: string, email: string, password: string, role: string = 'student') =>
    apiClient.post('/auth/register', { name, email, password, role }),
};

export const examService = {
  getAllExams: () => apiClient.get('/exams'),
  getExamById: (id: string) => apiClient.get(`/exams/${id}`),
  createExam: (examData: any) => apiClient.post('/exams', examData),
  updateExam: (id: string, examData: any) => apiClient.put(`/exams/${id}`, examData),
  deleteExam: (id: string) => apiClient.delete(`/exams/${id}`),
};

export const questionService = {
  getQuestionsByExam: (examId: string) => apiClient.get(`/questions/${examId}`),
  createQuestion: (questionData: any) => apiClient.post('/questions', questionData),
};
