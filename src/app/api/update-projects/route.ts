import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { Project } from "@/models/Project";

export async function GET() {
  try {
    await connectDB();
    
    await Project.findOneAndUpdate(
      { id: "subien" },
      {
        $set: {
          "details.challengeAndSolution": "El mayor reto fue manejar un estado global complejo para los filtros de búsqueda de propiedades (precio, ubicación, tipo) manteniendo un rendimiento óptimo, además de migrar el código heredado a TypeScript estricto. Se implementó un estado centralizado optimizado y se refactorizaron componentes críticos eliminando los tipos 'any', resultando en una aplicación estable y lista para producción.",
        },
      }
    );

    await Project.findOneAndUpdate(
      { id: "finflow" },
      {
        $set: {
          "details.challengeAndSolution": "Implementar un sistema de amortización y control de finanzas con cálculos dinámicos en tiempo real sin que la interfaz se congelara debido a los re-renders, además de lograr una experiencia visual inmersiva. Se optimizó el ciclo de vida de React utilizando memoización (useMemo/useCallback) para los cálculos pesados y se integraron gráficos dinámicos con Framer Motion para asegurar fluidez.",
        },
      }
    );

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
