import { supabase } from '../lib/supabase';

export class MediaRegistrationService {
  
  // Create a new media registration
  static async createRegistration(registrationData) {
    try {
      const { data: { user } } = await supabase?.auth?.getUser();
      
      if (!user) {
        return { error: { message: 'User must be authenticated to register' } };
      }

      const { data, error } = await supabase?.from('media_registrations')?.insert([{
          user_id: user?.id,
          ...registrationData
        }])?.select()?.single();

      return { data, error };
    } catch (error) {
      if (error?.message?.includes('Failed to fetch') || 
          error?.message?.includes('NetworkError')) {
        return { 
          error: { 
            message: 'Cannot connect to media registration service. Your Supabase project may be paused or inactive. Please check your Supabase dashboard and resume your project if needed.' 
          } 
        };
      }
      return { error: { message: 'Media registration failed. Please try again.' } };
    }
  }

  // Get user's media registration
  static async getUserRegistration() {
    try {
      const { data: { user } } = await supabase?.auth?.getUser();
      
      if (!user) {
        return { data: null, error: null };
      }

      const { data, error } = await supabase?.from('media_registrations')?.select('*')?.eq('user_id', user?.id)?.single();

      return { data, error };
    } catch (error) {
      if (error?.message?.includes('Failed to fetch') || 
          error?.message?.includes('NetworkError')) {
        return { 
          error: { 
            message: 'Cannot connect to media registration service. Please check your connection.' 
          } 
        };
      }
      return { data: null, error };
    }
  }

  // Update existing media registration
  static async updateRegistration(registrationId, updates) {
    try {
      const { data: { user } } = await supabase?.auth?.getUser();
      
      if (!user) {
        return { error: { message: 'User must be authenticated to update registration' } };
      }

      const { data, error } = await supabase?.from('media_registrations')?.update({
          ...updates,
          updated_at: new Date()?.toISOString()
        })?.eq('id', registrationId)?.eq('user_id', user?.id)?.select()?.single();

      return { data, error };
    } catch (error) {
      if (error?.message?.includes('Failed to fetch') || 
          error?.message?.includes('NetworkError')) {
        return { 
          error: { 
            message: 'Cannot connect to media registration service. Please check your connection.' 
          } 
        };
      }
      return { error: { message: 'Update failed. Please try again.' } };
    }
  }

  // Cancel media registration
  static async cancelRegistration(registrationId) {
    try {
      const { data: { user } } = await supabase?.auth?.getUser();
      
      if (!user) {
        return { error: { message: 'User must be authenticated to cancel registration' } };
      }

      const { data, error } = await supabase?.from('media_registrations')?.update({ registration_status: 'cancelled' })?.eq('id', registrationId)?.eq('user_id', user?.id)?.select()?.single();

      return { data, error };
    } catch (error) {
      if (error?.message?.includes('Failed to fetch') || 
          error?.message?.includes('NetworkError')) {
        return { 
          error: { 
            message: 'Cannot connect to media registration service. Please check your connection.' 
          } 
        };
      }
      return { error: { message: 'Cancellation failed. Please try again.' } };
    }
  }

  // Get media registration statistics
  static async getMediaStats() {
    try {
      const { data, error } = await supabase?.from('media_registrations')?.select('media_type, registration_status')?.not('registration_status', 'eq', 'cancelled');

      if (error) {
        return { 
          data: { 
            total: 0, 
            byType: {},
            byStatus: {}
          }, 
          error 
        };
      }

      const total = data?.length || 0;
      const byType = {};
      const byStatus = {};

      data?.forEach(registration => {
        const type = registration?.media_type;
        const status = registration?.registration_status;
        
        byType[type] = (byType?.[type] || 0) + 1;
        byStatus[status] = (byStatus?.[status] || 0) + 1;
      });

      return { 
        data: { total, byType, byStatus }, 
        error: null 
      };
    } catch (error) {
      return { 
        data: { 
          total: 0, 
          byType: {},
          byStatus: {}
        }, 
        error: { message: 'Could not load media statistics.' }
      };
    }
  }
}