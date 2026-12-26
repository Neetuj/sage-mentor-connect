export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "12.2.12"
  }
  public: {
    Tables: {
      featured_quotes: {
        Row: {
          author_name: string
          author_organization: string | null
          author_role: string
          created_at: string
          display_order: number
          id: string
          is_featured: boolean
          is_visible: boolean
          quote_text: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          author_name: string
          author_organization?: string | null
          author_role: string
          created_at?: string
          display_order?: number
          id?: string
          is_featured?: boolean
          is_visible?: boolean
          quote_text: string
          updated_at?: string
        }
        Update: {
          author_name?: string
          author_organization?: string | null
          author_role?: string
          created_at?: string
          display_order?: number
          id?: string
          is_featured?: boolean
          is_visible?: boolean
          quote_text?: string
          updated_at?: string
        }
        Relationships: []
      }
      notifications: {
        Row: {
          created_at: string
          cta_link: string
          cta_text: string
          id: string
          is_active: boolean
          message: string
          priority: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          cta_link: string
          cta_text: string
          id?: string
          is_active?: boolean
          message: string
          priority?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          cta_link?: string
          cta_text?: string
          id?: string
          is_active?: boolean
          message?: string
          priority?: number
          updated_at?: string
        }
        Relationships: []
      }
      partners: {
        Row: {
          created_at: string
          display_order: number
          id: string
          is_visible: boolean
          logo_url: string
          name: string
          updated_at: string
          website_url: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          display_order?: number
          id?: string
          is_visible?: boolean
          logo_url: string
          name: string
          updated_at?: string
          website_url?: string | null
        }
        Update: {
          created_at?: string
          display_order?: number
          id?: string
          is_visible?: boolean
          logo_url?: string
          name?: string
          updated_at?: string
          website_url?: string | null
        }
        Relationships: []
      }
      past_events: {
        Row: {
          attendees: number
          category: string
          created_at: string
          date: string
          display_order: number
          event_image_url: string | null
          id: string
          impact: string
          is_visible: boolean
          location: string
          speaker: string | null
          summary: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          attendees?: number
          category: string
          created_at?: string
          date: string
          display_order?: number
          event_image_url?: string | null
          id?: string
          impact: string
          is_visible?: boolean
          location: string
          speaker?: string | null
          summary: string
          title: string
          updated_at?: string
        }
        Update: {
          attendees?: number
          category?: string
          created_at?: string
          date?: string
          display_order?: number
          event_image_url?: string | null
          id?: string
          impact?: string
          is_visible?: boolean
          location?: string
          speaker?: string | null
          summary?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          created_at: string
          email: string
          full_name: string | null
          id: string
          role: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          full_name?: string | null
          id: string
          role?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          email?: string
          full_name?: string | null
          id?: string
          role?: string
          updated_at?: string
        }
        Relationships: []
      }
      seminar_schedule_items: {
        Row: {
          created_at: string
          display_order: number
          event_description: string | null
          event_title: string
          id: string
          seminar_id: string
          speaker: string | null
          time_slot: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          display_order?: number
          event_description?: string | null
          event_title: string
          id?: string
          seminar_id: string
          speaker?: string | null
          time_slot: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          display_order?: number
          event_description?: string | null
          event_title?: string
          id?: string
          seminar_id?: string
          speaker?: string | null
          time_slot?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "seminar_schedule_items_seminar_id_fkey"
            columns: ["seminar_id"]
            isOneToOne: false
            referencedRelation: "seminars"
            referencedColumns: ["id"]
          },
        ]
      }
      seminars: {
        Row: {
          audience: string
          capacity: number
          category: string
          created_at: string
          date: string | null
          description: string
          google_form_url: string | null
          host_image_url: string | null
          id: string
          location: string
          registered: number
          registration_status: string
          registration_type: string
          speaker: string
          time: string
          title: string
          topic_image_url: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          audience: string
          capacity?: number
          category: string
          created_at?: string
          date?: string | null
          description: string
          google_form_url?: string | null
          host_image_url?: string | null
          id?: string
          location: string
          registered?: number
          registration_status?: string
          registration_type?: string
          speaker: string
          time: string
          title: string
          topic_image_url?: string | null
          updated_at?: string
        }
        Update: {
          audience?: string
          capacity?: number
          category?: string
          created_at?: string
          date?: string | null
          description?: string
          google_form_url?: string | null
          host_image_url?: string | null
          id?: string
          location?: string
          registered?: number
          registration_status?: string
          registration_type?: string
          speaker?: string
          time?: string
          title?: string
          topic_image_url?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      site_settings: {
        Row: {
          created_at: string
          id: string
          setting_key: string
          setting_value: NonNullable<Json>
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          setting_key: string
          setting_value: NonNullable<Json>
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          setting_key?: string
          setting_value?: NonNullable<Json>
          updated_at?: string
        }
        Relationships: []
      }
      site_stats: {
        Row: {
          created_at: string
          display_order: number
          icon_name: string
          id: string
          is_visible: boolean
          stat_label: string
          stat_value: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          display_order?: number
          icon_name?: string
          id?: string
          is_visible?: boolean
          stat_label: string
          stat_value: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          display_order?: number
          icon_name?: string
          id?: string
          is_visible?: boolean
          stat_label?: string
          stat_value?: string
          updated_at?: string
        }
        Relationships: []
      }
      submissions: {
        Row: {
          additional_info: string | null
          city: string | null
          created_at: string
          email: string
          form_type: string
          grade_level: string | null
          id: string
          interests: string | null
          name: string
          parent_email: string | null
          school: string | null
          state: string | null
          is_valid_public_submission: boolean | null
        }
        ComputedFields: "is_valid_public_submission"
        Insert: {
          additional_info?: string | null
          city?: string | null
          created_at?: string
          email: string
          form_type: string
          grade_level?: string | null
          id?: string
          interests?: string | null
          name: string
          parent_email?: string | null
          school?: string | null
          state?: string | null
        }
        Update: {
          additional_info?: string | null
          city?: string | null
          created_at?: string
          email?: string
          form_type?: string
          grade_level?: string | null
          id?: string
          interests?: string | null
          name?: string
          parent_email?: string | null
          school?: string | null
          state?: string | null
        }
        Relationships: []
      }
      team_members: {
        Row: {
          bio: string | null
          created_at: string
          email: string | null
          id: string
          latitude: number
          location: string
          longitude: number
          name: string
          profile_image_url: string | null
          role: string
          school: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          bio?: string | null
          created_at?: string
          email?: string | null
          id?: string
          latitude: number
          location: string
          longitude: number
          name: string
          profile_image_url?: string | null
          role: string
          school?: string | null
          updated_at?: string
        }
        Update: {
          bio?: string | null
          created_at?: string
          email?: string | null
          id?: string
          latitude?: number
          location?: string
          longitude?: number
          name?: string
          profile_image_url?: string | null
          role?: string
          school?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      testimonials: {
        Row: {
          content: string
          created_at: string
          id: string
          is_visible: boolean
          name: string
          organization: string | null
          rating: number
          role: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          id?: string
          is_visible?: boolean
          name: string
          organization?: string | null
          rating?: number
          role: string
          updated_at?: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          is_visible?: boolean
          name?: string
          organization?: string | null
          rating?: number
          role?: string
          updated_at?: string
        }
        Relationships: []
      }
      tutor_applications: {
        Row: {
          additional_info: string | null
          availability: string
          city: string
          country: string
          created_at: string
          email: string
          evidence: NonNullable<Json>
          full_name: string
          id: string
          interests: string
          internal_notes: string | null
          school: string | null
          state: string
          status: string
          subjects: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          additional_info?: string | null
          availability: string
          city: string
          country: string
          created_at?: string
          email: string
          evidence?: NonNullable<Json>
          full_name: string
          id: string
          interests: string
          internal_notes?: string | null
          school?: string | null
          state: string
          status?: string
          subjects: string
          updated_at?: string
        }
        Update: {
          additional_info?: string | null
          availability?: string
          city?: string
          country?: string
          created_at?: string
          email?: string
          evidence?: NonNullable<Json>
          full_name?: string
          id?: string
          interests?: string
          internal_notes?: string | null
          school?: string | null
          state?: string
          status?: string
          subjects?: string
          updated_at?: string
        }
        Relationships: []
      }
      tutors: {
        Row: {
          availability: boolean
          bio: string
          created_at: string
          id: string
          name: string
          profile_image_url: string | null
          rating: number
          school: string
          skills: string[]
          specialty: string
          students: number
          timezone: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          availability?: boolean
          bio: string
          created_at?: string
          id?: string
          name: string
          profile_image_url?: string | null
          rating?: number
          school: string
          skills?: string[]
          specialty: string
          students?: number
          timezone?: string | null
          updated_at?: string
        }
        Update: {
          availability?: boolean
          bio?: string
          created_at?: string
          id?: string
          name?: string
          profile_image_url?: string | null
          rating?: number
          school?: string
          skills?: string[]
          specialty?: string
          students?: number
          timezone?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      volunteer_hours: {
        Row: {
          activity_title: string
          created_at: string
          description: string
          end_date: string
          evidence: NonNullable<Json>
          id: string
          people_impacted: number
          review_comment: string | null
          signoff: NonNullable<Json>
          start_date: string
          status: string
          supervisor_email: string
          supervisor_name: string
          total_hours: number
          updated_at: string
          user_id: string
          volunteer_name: string
        }
        ComputedFields: never
        Insert: {
          activity_title: string
          created_at?: string
          description: string
          end_date: string
          evidence: NonNullable<Json>
          id: string
          people_impacted: number
          review_comment?: string | null
          signoff: NonNullable<Json>
          start_date: string
          status?: string
          supervisor_email: string
          supervisor_name: string
          total_hours: number
          updated_at?: string
          user_id?: string
          volunteer_name: string
        }
        Update: {
          activity_title?: string
          created_at?: string
          description?: string
          end_date?: string
          evidence?: NonNullable<Json>
          id?: string
          people_impacted?: number
          review_comment?: string | null
          signoff?: NonNullable<Json>
          start_date?: string
          status?: string
          supervisor_email?: string
          supervisor_name?: string
          total_hours?: number
          updated_at?: string
          user_id?: string
          volunteer_name?: string
        }
        Relationships: []
      }
    }
    Views: {
      public_team_members: {
        Row: {
          bio: string | null
          created_at: string | null
          id: string | null
          latitude: number | null
          location: string | null
          longitude: number | null
          name: string | null
          profile_image_url: string | null
          role: string | null
          school: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          bio?: string | null
          created_at?: string | null
          id?: string | null
          latitude?: number | null
          location?: string | null
          longitude?: number | null
          name?: string | null
          profile_image_url?: string | null
          role?: string | null
          school?: string | null
          updated_at?: string | null
        }
        Update: {
          bio?: string | null
          created_at?: string | null
          id?: string | null
          latitude?: number | null
          location?: string | null
          longitude?: number | null
          name?: string | null
          profile_image_url?: string | null
          role?: string | null
          school?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
    }
    Functions: {
      add_sage_admin: { Args: { admin_email: string }; Returns: undefined }
      is_admin: { Args: { user_id?: string }; Returns: boolean }
      is_valid_public_submission: {
        Args: {
          s: Omit<
            Database["public"]["Tables"]["submissions"]["Row"],
            Database["public"]["Tables"]["submissions"]["ComputedFields"]
          >
        }
        Returns: boolean
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
