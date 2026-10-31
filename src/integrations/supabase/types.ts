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
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      actividades: {
        Row: {
          actividad: string
          cantidad: number
          costo: number
          created_at: string
          fecha: string
          id: string
          jornales: number
          lote: string
          lote_id: string | null
          trabajadores: number
          unidad: string
          user_id: string
        }
        Insert: {
          actividad: string
          cantidad?: number
          costo?: number
          created_at?: string
          fecha: string
          id?: string
          jornales?: number
          lote?: string
          lote_id?: string | null
          trabajadores?: number
          unidad?: string
          user_id?: string
        }
        Update: {
          actividad?: string
          cantidad?: number
          costo?: number
          created_at?: string
          fecha?: string
          id?: string
          jornales?: number
          lote?: string
          lote_id?: string | null
          trabajadores?: number
          unidad?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "actividades_lote_id_fkey"
            columns: ["lote_id"]
            isOneToOne: false
            referencedRelation: "lotes"
            referencedColumns: ["id"]
          },
        ]
      }
      beneficio_secado: {
        Row: {
          created_at: string
          fecha_fin: string | null
          fecha_inicio: string
          humedad_final: number | null
          humedad_inicial: number | null
          id: string
          kg_entrada: number
          kg_salida: number
          lote_id: string | null
          notas: string
          proceso: string
          user_id: string
        }
        Insert: {
          created_at?: string
          fecha_fin?: string | null
          fecha_inicio: string
          humedad_final?: number | null
          humedad_inicial?: number | null
          id?: string
          kg_entrada?: number
          kg_salida?: number
          lote_id?: string | null
          notas?: string
          proceso?: string
          user_id?: string
        }
        Update: {
          created_at?: string
          fecha_fin?: string | null
          fecha_inicio?: string
          humedad_final?: number | null
          humedad_inicial?: number | null
          id?: string
          kg_entrada?: number
          kg_salida?: number
          lote_id?: string | null
          notas?: string
          proceso?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "beneficio_secado_lote_id_fkey"
            columns: ["lote_id"]
            isOneToOne: false
            referencedRelation: "lotes"
            referencedColumns: ["id"]
          },
        ]
      }
      calidad_cafe: {
        Row: {
          created_at: string
          fecha: string
          id: string
          lote_id: string | null
          pct_brocado: number
          pct_otros: number
          pct_pasilla: number
          pct_verde: number
          user_id: string
        }
        Insert: {
          created_at?: string
          fecha: string
          id?: string
          lote_id?: string | null
          pct_brocado?: number
          pct_otros?: number
          pct_pasilla?: number
          pct_verde?: number
          user_id?: string
        }
        Update: {
          created_at?: string
          fecha?: string
          id?: string
          lote_id?: string | null
          pct_brocado?: number
          pct_otros?: number
          pct_pasilla?: number
          pct_verde?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "calidad_cafe_lote_id_fkey"
            columns: ["lote_id"]
            isOneToOne: false
            referencedRelation: "lotes"
            referencedColumns: ["id"]
          },
        ]
      }
      configuracion: {
        Row: {
          created_at: string
          id: string
          precio_arroba: number
          tarifa_jornal: number
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          precio_arroba?: number
          tarifa_jornal?: number
          user_id?: string
        }
        Update: {
          created_at?: string
          id?: string
          precio_arroba?: number
          tarifa_jornal?: number
          user_id?: string
        }
        Relationships: []
      }
      cosechas: {
        Row: {
          cerrada: boolean
          created_at: string
          fecha_fin: string | null
          fecha_inicio: string
          id: string
          nombre: string
          notas: string
          user_id: string
        }
        Insert: {
          cerrada?: boolean
          created_at?: string
          fecha_fin?: string | null
          fecha_inicio: string
          id?: string
          nombre: string
          notas?: string
          user_id?: string
        }
        Update: {
          cerrada?: boolean
          created_at?: string
          fecha_fin?: string | null
          fecha_inicio?: string
          id?: string
          nombre?: string
          notas?: string
          user_id?: string
        }
        Relationships: []
      }
      cuentas_por_pagar: {
        Row: {
          created_at: string
          descripcion: string
          fecha_vencimiento: string | null
          id: string
          pagada: boolean
          proveedor: string
          user_id: string
          valor: number
        }
        Insert: {
          created_at?: string
          descripcion?: string
          fecha_vencimiento?: string | null
          id?: string
          pagada?: boolean
          proveedor: string
          user_id?: string
          valor?: number
        }
        Update: {
          created_at?: string
          descripcion?: string
          fecha_vencimiento?: string | null
          id?: string
          pagada?: boolean
          proveedor?: string
          user_id?: string
          valor?: number
        }
        Relationships: []
      }
      dosis_insumos: {
        Row: {
          created_at: string
          dosis_por_arbol: number
          fecha: string
          id: string
          insumo_id: string | null
          lote_id: string | null
          user_id: string
        }
        Insert: {
          created_at?: string
          dosis_por_arbol?: number
          fecha: string
          id?: string
          insumo_id?: string | null
          lote_id?: string | null
          user_id?: string
        }
        Update: {
          created_at?: string
          dosis_por_arbol?: number
          fecha?: string
          id?: string
          insumo_id?: string | null
          lote_id?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "dosis_insumos_insumo_id_fkey"
            columns: ["insumo_id"]
            isOneToOne: false
            referencedRelation: "inventario_insumos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dosis_insumos_lote_id_fkey"
            columns: ["lote_id"]
            isOneToOne: false
            referencedRelation: "lotes"
            referencedColumns: ["id"]
          },
        ]
      }
      fincas: {
        Row: {
          altitud: number
          caficultor: string
          created_at: string
          id: string
          municipio: string
          nombre: string
          ubicacion: string
          user_id: string
        }
        Insert: {
          altitud?: number
          caficultor?: string
          created_at?: string
          id?: string
          municipio?: string
          nombre: string
          ubicacion?: string
          user_id?: string
        }
        Update: {
          altitud?: number
          caficultor?: string
          created_at?: string
          id?: string
          municipio?: string
          nombre?: string
          ubicacion?: string
          user_id?: string
        }
        Relationships: []
      }
      historial_agronomico: {
        Row: {
          created_at: string
          descripcion: string
          fecha: string
          id: string
          lote_id: string | null
          tipo: string
          user_id: string
        }
        Insert: {
          created_at?: string
          descripcion?: string
          fecha: string
          id?: string
          lote_id?: string | null
          tipo: string
          user_id?: string
        }
        Update: {
          created_at?: string
          descripcion?: string
          fecha?: string
          id?: string
          lote_id?: string | null
          tipo?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "historial_agronomico_lote_id_fkey"
            columns: ["lote_id"]
            isOneToOne: false
            referencedRelation: "lotes"
            referencedColumns: ["id"]
          },
        ]
      }
      inventario_insumos: {
        Row: {
          created_at: string
          id: string
          nombre: string
          stock: number
          stock_minimo: number
          unidad: string
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          nombre: string
          stock?: number
          stock_minimo?: number
          unidad?: string
          user_id?: string
        }
        Update: {
          created_at?: string
          id?: string
          nombre?: string
          stock?: number
          stock_minimo?: number
          unidad?: string
          user_id?: string
        }
        Relationships: []
      }
      liquidaciones: {
        Row: {
          created_at: string
          id: string
          pagada: boolean
          recolector_id: string | null
          semana_fin: string
          semana_inicio: string
          total_kilos: number
          total_pagar: number
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          pagada?: boolean
          recolector_id?: string | null
          semana_fin: string
          semana_inicio: string
          total_kilos?: number
          total_pagar?: number
          user_id?: string
        }
        Update: {
          created_at?: string
          id?: string
          pagada?: boolean
          recolector_id?: string | null
          semana_fin?: string
          semana_inicio?: string
          total_kilos?: number
          total_pagar?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "liquidaciones_recolector_id_fkey"
            columns: ["recolector_id"]
            isOneToOne: false
            referencedRelation: "recolectores"
            referencedColumns: ["id"]
          },
        ]
      }
      lluvias: {
        Row: {
          created_at: string
          fecha: string
          id: string
          lote_id: string | null
          mm: number
          user_id: string
        }
        Insert: {
          created_at?: string
          fecha: string
          id?: string
          lote_id?: string | null
          mm?: number
          user_id?: string
        }
        Update: {
          created_at?: string
          fecha?: string
          id?: string
          lote_id?: string | null
          mm?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "lluvias_lote_id_fkey"
            columns: ["lote_id"]
            isOneToOne: false
            referencedRelation: "lotes"
            referencedColumns: ["id"]
          },
        ]
      }
      lotes: {
        Row: {
          anio_siembra: number | null
          area_ha: number
          created_at: string
          densidad_arboles: number
          edad_anios: number
          estado: string
          factor_cereza_cps: number | null
          finca_id: string | null
          id: string
          nombre: string
          renovacion: string
          user_id: string
          variedad: string
        }
        Insert: {
          anio_siembra?: number | null
          area_ha?: number
          created_at?: string
          densidad_arboles?: number
          edad_anios?: number
          estado?: string
          factor_cereza_cps?: number | null
          finca_id?: string | null
          id?: string
          nombre: string
          renovacion?: string
          user_id?: string
          variedad?: string
        }
        Update: {
          anio_siembra?: number | null
          area_ha?: number
          created_at?: string
          densidad_arboles?: number
          edad_anios?: number
          estado?: string
          factor_cereza_cps?: number | null
          finca_id?: string | null
          id?: string
          nombre?: string
          renovacion?: string
          user_id?: string
          variedad?: string
        }
        Relationships: [
          {
            foreignKeyName: "lotes_finca_id_fkey"
            columns: ["finca_id"]
            isOneToOne: false
            referencedRelation: "fincas"
            referencedColumns: ["id"]
          },
        ]
      }
      miembros_finca: {
        Row: {
          created_at: string
          email: string
          id: string
          member_id: string | null
          owner_id: string
        }
        Insert: {
          created_at?: string
          email: string
          id?: string
          member_id?: string | null
          owner_id: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          member_id?: string | null
          owner_id?: string
        }
        Relationships: []
      }
      movimientos: {
        Row: {
          adjunto_url: string | null
          categoria: string
          created_at: string
          descripcion: string
          fecha: string
          id: string
          lote_id: string | null
          tipo: string
          user_id: string
          valor: number
        }
        Insert: {
          adjunto_url?: string | null
          categoria: string
          created_at?: string
          descripcion?: string
          fecha: string
          id?: string
          lote_id?: string | null
          tipo: string
          user_id?: string
          valor: number
        }
        Update: {
          adjunto_url?: string | null
          categoria?: string
          created_at?: string
          descripcion?: string
          fecha?: string
          id?: string
          lote_id?: string | null
          tipo?: string
          user_id?: string
          valor?: number
        }
        Relationships: [
          {
            foreignKeyName: "movimientos_lote_id_fkey"
            columns: ["lote_id"]
            isOneToOne: false
            referencedRelation: "lotes"
            referencedColumns: ["id"]
          },
        ]
      }
      movimientos_insumo: {
        Row: {
          cantidad: number
          created_at: string
          fecha: string
          id: string
          insumo_id: string | null
          nota: string
          tipo: string
          user_id: string
        }
        Insert: {
          cantidad?: number
          created_at?: string
          fecha: string
          id?: string
          insumo_id?: string | null
          nota?: string
          tipo: string
          user_id?: string
        }
        Update: {
          cantidad?: number
          created_at?: string
          fecha?: string
          id?: string
          insumo_id?: string | null
          nota?: string
          tipo?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "movimientos_insumo_insumo_id_fkey"
            columns: ["insumo_id"]
            isOneToOne: false
            referencedRelation: "inventario_insumos"
            referencedColumns: ["id"]
          },
        ]
      }
      planificador_labores: {
        Row: {
          created_at: string
          estado: string
          fecha_programada: string
          id: string
          labor: string
          lote_id: string | null
          user_id: string
        }
        Insert: {
          created_at?: string
          estado?: string
          fecha_programada: string
          id?: string
          labor: string
          lote_id?: string | null
          user_id?: string
        }
        Update: {
          created_at?: string
          estado?: string
          fecha_programada?: string
          id?: string
          labor?: string
          lote_id?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "planificador_labores_lote_id_fkey"
            columns: ["lote_id"]
            isOneToOne: false
            referencedRelation: "lotes"
            referencedColumns: ["id"]
          },
        ]
      }
      presupuestos: {
        Row: {
          categoria: string
          created_at: string
          id: string
          mes: string
          user_id: string
          valor: number
        }
        Insert: {
          categoria: string
          created_at?: string
          id?: string
          mes: string
          user_id?: string
          valor?: number
        }
        Update: {
          categoria?: string
          created_at?: string
          id?: string
          mes?: string
          user_id?: string
          valor?: number
        }
        Relationships: []
      }
      recoleccion_diaria: {
        Row: {
          created_at: string
          fecha: string
          id: string
          kilos: number
          lote_id: string | null
          recolector_id: string | null
          tarifa_kg: number
          user_id: string
        }
        Insert: {
          created_at?: string
          fecha: string
          id?: string
          kilos?: number
          lote_id?: string | null
          recolector_id?: string | null
          tarifa_kg?: number
          user_id?: string
        }
        Update: {
          created_at?: string
          fecha?: string
          id?: string
          kilos?: number
          lote_id?: string | null
          recolector_id?: string | null
          tarifa_kg?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "recoleccion_diaria_lote_id_fkey"
            columns: ["lote_id"]
            isOneToOne: false
            referencedRelation: "lotes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "recoleccion_diaria_recolector_id_fkey"
            columns: ["recolector_id"]
            isOneToOne: false
            referencedRelation: "recolectores"
            referencedColumns: ["id"]
          },
        ]
      }
      recolectores: {
        Row: {
          activo: boolean
          created_at: string
          id: string
          nombre: string
          tarifa_kg: number
          user_id: string
        }
        Insert: {
          activo?: boolean
          created_at?: string
          id?: string
          nombre: string
          tarifa_kg?: number
          user_id?: string
        }
        Update: {
          activo?: boolean
          created_at?: string
          id?: string
          nombre?: string
          tarifa_kg?: number
          user_id?: string
        }
        Relationships: []
      }
      registros_v2: {
        Row: {
          created_at: string
          datos: Json
          id: string
          tipo: string
          user_id: string
        }
        Insert: {
          created_at?: string
          datos?: Json
          id?: string
          tipo: string
          user_id: string
        }
        Update: {
          created_at?: string
          datos?: Json
          id?: string
          tipo?: string
          user_id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      aceptar_invitacion: { Args: never; Returns: string }
      es_miembro: { Args: { _owner: string }; Returns: boolean }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      restore_farm_v2: { Args: { payload: Json }; Returns: number }
    }
    Enums: {
      app_role: "propietario" | "mayordomo"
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
    Enums: {
      app_role: ["propietario", "mayordomo"],
    },
  },
} as const
