import api from './axios';

// Auth
export const authAPI = {
  register: (data: any) => api.post('/auth/register', data),
  login: (data: any) => api.post('/auth/login', data),
};

// Profile
export const profileAPI = {
  get: () => api.get('/profile'),
  update: (data: any) => api.put('/profile', data),
  uploadResume: (file: File) => {
    const form = new FormData();
    form.append('file', file);
    return api.post('/profile/resume', form, { headers: { 'Content-Type': 'multipart/form-data' } });
  },
};

// Qualifications
export const qualificationsAPI = {
  getAll: () => api.get('/qualifications'),
  add: (data: any) => api.post('/qualifications', data),
  delete: (id: number) => api.delete(`/qualifications/${id}`),
};

// Work Experience
export const experiencesAPI = {
  getAll: () => api.get('/experiences'),
  add: (data: any) => api.post('/experiences', data),
  delete: (id: number) => api.delete(`/experiences/${id}`),
};

// Subjects
export const subjectsAPI = {
  getAll: () => api.get('/subjects'),
  update: (subjects: string[]) => api.put('/subjects', { subjects }),
};

// Jobs
export const jobsAPI = {
  search: (params: any) => api.get('/jobs', { params }),
  getById: (id: number) => api.get(`/jobs/${id}`),
};

// Applications
export const applicationsAPI = {
  apply: (jobId: number) => api.post('/applications', { jobId }),
  getAll: () => api.get('/applications'),
  getByStatus: (status: string) => api.get(`/applications/status/${status}`),
  withdraw: (id: number) => api.delete(`/applications/${id}`),
};

// Saved Jobs
export const savedJobsAPI = {
  getAll: () => api.get('/saved-jobs'),
  save: (jobId: number) => api.post('/saved-jobs', { jobId }),
  remove: (id: number) => api.delete(`/saved-jobs/${id}`),
};

// Dashboard
export const dashboardAPI = {
  getStats: () => api.get('/dashboard/stats'),
};
