class Routes {
   
    static Auth = {
      login: '/auth/login',
      register: '/auth/register',
      logout: '/auth/logout',
      refreshToken: '/auth/refresh',
      me: '/auth/profile',
      forgotPassword: '/auth/forgot-password',
      verifyOTP: '/auth/verify-otp',
      resendOTP: '/auth/resend-otp',
    };
  
    static Users = {
      list: (params?: { page?: number; limit?: number; search?: string }) => this.withQueryParams('/users', params),
      profile: (userId: string) => `/users/${userId}`,
      updateProfile: (userId: string) => `/users/${userId}`,
    };

    static EmailTemplates = {
      list: (params?: { search?: string; key?: string }) => this.withQueryParams('/email-templates', params),
      create: '/email-templates',
      getById: (id: string) => `/email-templates/${id}`,
      update: (id: string) => `/email-templates/${id}`,
      delete: (id: string) => `/email-templates/${id}`,
    };

    static Banks = {
      list: () => '/banks',
      create: '/banks',
      getById: (id: string) => `/banks/${id}`,
      update: (id: string) => `/banks/${id}`,
      delete: (id: string) => `/banks/${id}`,
      addContacts: (id: string) => `/banks/${id}/contacts`,
    };

    static Templates = {
      list: (params?: { search?: string; isActive?: boolean }) => this.withQueryParams('/form-templates', params),
      create: '/form-templates',
      getById: (id: string) => `/form-templates/${id}`,
      update: (id: string) => `/form-templates/${id}`,
      delete: (id: string) => `/form-templates/${id}`,
    };

    static AI = {
      chat: '/ai/chat',
    };

    static Analytics = {
      get: '/analytics',
    };

    static Requests = {
      list: () => '/requests',
      create: '/requests',
    };
  
    private static withQueryParams(
        path: string,
        params?: Record<string, any>
      ): string {
        if (!params) return path;
    
        const searchParams = new URLSearchParams();
    
        for (const [key, value] of Object.entries(params)) {
          if (value !== undefined && value !== null) {
            searchParams.append(key, String(value));
          }
        }
    
        const queryString = searchParams.toString();
        return queryString ? `${path}?${queryString}` : path;
      }
  }
  
  export default Routes;
  