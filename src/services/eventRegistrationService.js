import { supabase } from '../lib/supabase';

export class EventRegistrationService {
  
  // Create a new event registration
  static async createRegistration(registrationData) {
    try {
      const { data: { user } } = await supabase?.auth?.getUser();
      
      if (!user) {
        return { error: { message: 'User must be authenticated to register' } };
      }

      const { data, error } = await supabase?.from('event_registrations')?.insert([{
          user_id: user?.id,
          ...registrationData
        }])?.select()?.single();

      return { data, error };
    } catch (error) {
      if (error?.message?.includes('Failed to fetch') || 
          error?.message?.includes('NetworkError')) {
        return { 
          error: { 
            message: 'Cannot connect to registration service. Your Supabase project may be paused or inactive. Please check your Supabase dashboard and resume your project if needed.' 
          } 
        };
      }
      return { error: { message: 'Registration failed. Please try again.' } };
    }
  }

  // Get user's event registration
  static async getUserRegistration() {
    try {
      const { data: { user } } = await supabase?.auth?.getUser();
      
      if (!user) {
        return { data: null, error: null };
      }

      const { data, error } = await supabase?.from('event_registrations')?.select('*')?.eq('user_id', user?.id)?.single();

      return { data, error };
    } catch (error) {
      if (error?.message?.includes('Failed to fetch') || 
          error?.message?.includes('NetworkError')) {
        return { 
          error: { 
            message: 'Cannot connect to registration service. Please check your connection.' 
          } 
        };
      }
      return { data: null, error };
    }
  }

  // Update existing registration
  static async updateRegistration(registrationId, updates) {
    try {
      const { data: { user } } = await supabase?.auth?.getUser();
      
      if (!user) {
        return { error: { message: 'User must be authenticated to update registration' } };
      }

      const { data, error } = await supabase?.from('event_registrations')?.update({
          ...updates,
          updated_at: new Date()?.toISOString()
        })?.eq('id', registrationId)?.eq('user_id', user?.id)?.select()?.single();

      return { data, error };
    } catch (error) {
      if (error?.message?.includes('Failed to fetch') || 
          error?.message?.includes('NetworkError')) {
        return { 
          error: { 
            message: 'Cannot connect to registration service. Please check your connection.' 
          } 
        };
      }
      return { error: { message: 'Update failed. Please try again.' } };
    }
  }

  // Cancel registration
  static async cancelRegistration(registrationId) {
    try {
      const { data: { user } } = await supabase?.auth?.getUser();
      
      if (!user) {
        return { error: { message: 'User must be authenticated to cancel registration' } };
      }

      const { data, error } = await supabase?.from('event_registrations')?.update({ registration_status: 'cancelled' })?.eq('id', registrationId)?.eq('user_id', user?.id)?.select()?.single();

      return { data, error };
    } catch (error) {
      if (error?.message?.includes('Failed to fetch') || 
          error?.message?.includes('NetworkError')) {
        return { 
          error: { 
            message: 'Cannot connect to registration service. Please check your connection.' 
          } 
        };
      }
      return { error: { message: 'Cancellation failed. Please try again.' } };
    }
  }

  // Get registration statistics (for capacity indicator)
  static async getRegistrationStats() {
    try {
      const { data, error } = await supabase?.from('event_registrations')?.select('registration_status')?.not('registration_status', 'eq', 'cancelled');

      if (error) {
        return { 
          data: { total: 500, registered: 0, remaining: 500 }, 
          error 
        };
      }

      const registered = data?.length || 0;
      const total = 500; // Event capacity
      const remaining = total - registered;

      return { 
        data: { total, registered, remaining }, 
        error: null 
      };
    } catch (error) {
      // Return fallback data for offline/error states
      return { 
        data: { total: 500, registered: 0, remaining: 500 }, 
        error: { message: 'Could not load registration statistics.' }
      };
    }
  }
}