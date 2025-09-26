'use client';

import { Button } from "@/components/ui/button";
import { useApp } from "@/context/AppContext";
import { Download } from "lucide-react";

export function DownloadReportButton() {
    const { loads, drivers } = useApp();

    const downloadCSV = () => {
        const headers = [
            "ID Carga",
            "Nombre Carga",
            "Estado",
            "ID Conductor",
            "Nombre Conductor",
            "Hora de Inicio",
            "Hora de Fin",
            "Nro. Personas",
            "Observaciones",
            "URL Foto Camión"
        ];

        const data = loads.map(load => {
            const driver = drivers.find(d => d.id === load.driverId);
            return [
                `"${load.id}"`,
                `"${load.name}"`,
                `"${load.status}"`,
                `"${load.driverId || ''}"`,
                `"${driver?.name || 'Sin Asignar'}"`,
                `"${load.startTime ? new Date(load.startTime).toLocaleString('es-ES') : ''}"`,
                `"${load.endTime ? new Date(load.endTime).toLocaleString('es-ES') : ''}"`,
                `"${load.peopleCount || ''}"`,
                `"${(load.observations || '').replace(/"/g, '""')}"`,
                `"${load.truckPhotoUrl || ''}"`
            ].join(',');
        });

        const csvContent = "data:text/csv;charset=utf-8," 
            + headers.join(",") + "\n" 
            + data.join("\n");

        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", `reporte_cargas_${new Date().toISOString().split('T')[0]}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };


    return (
        <Button variant="outline" onClick={downloadCSV}>
            <Download className="mr-2 h-4 w-4" />
            Descargar Reporte
        </Button>
    )

}