import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Checkbox } from "@/components/ui/checkbox";
import { ArrowLeft, ArrowRight, Camera, Download } from "lucide-react";
import { motion } from "framer-motion";
import * as XLSX from "xlsx";
import jsPDF from "jspdf";

const initialTeam = [
  { name: "Roderick", role: "Founder | Strateeg" },
  { name: "Nils", role: "Founder | Webontwikkelaar" },
  { name: "Sanne", role: "Founder | Marketing-specialist" },
  { name: "Twan", role: "Strateeg | Accountmanager" },
  { name: "Thom", role: "Strateeg | Projectmanager | Webdesign" },
  { name: "Tom", role: "Webontwikkelaar" },
  { name: "Remco", role: "SEO-specialist" },
  { name: "Isa", role: "SEO-specialist" },
  { name: "Lieke", role: "SEA & Social specialist" },
  { name: "Loek", role: "Online marketeer" },
  { name: "Bart", role: "Online marketeer" },
  { name: "Lars", role: "GEO & AI specialist" },
];

const photoStructure = [
  {
    label: "Close-up serieus",
    direction: "links",
    example:
      "https://images.unsplash.com/photo-1607746882042-944635dfe10e",
  },
  {
    label: "Close-up lachend",
    direction: "links",
    example:
      "https://images.unsplash.com/photo-1556157382-97eda2d62296",
  },
  {
    label: "Half-body",
    direction: "links",
    example:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c",
  },
  {
    label: "Actiebeeld",
    direction: "links",
    example:
      "https://images.unsplash.com/photo-1552664730-d307ca884978",
  },
  {
    label: "Close-up serieus",
    direction: "rechts",
    example:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2",
  },
  {
    label: "Close-up lachend",
    direction: "rechts",
    example:
      "https://images.unsplash.com/photo-1544723795-3fb6469f5b39",
  },
  {
    label: "Half-body",
    direction: "rechts",
    example:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330",
  },
  {
    label: "Actiebeeld",
    direction: "rechts",
    example:
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d",
  },
  {
    label: "Frontaal",
    direction: "center",
    example:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
  },
];

export default function BedrijfsfotosProductieApp() {
  const [team, setTeam] = useState(
    initialTeam.map((member) => ({
      ...member,
      status: "Ingepland",
      notes: "",
      timeSlot: "",
      photos: photoStructure.map(() => ({ checked: false, file: null })),
    }))
  );

  const updatePhoto = (memberIndex, photoIndex, data) => {
    const updated = [...team];
    updated[memberIndex].photos[photoIndex] = {
      ...updated[memberIndex].photos[photoIndex],
      ...data,
    };
    setTeam(updated);
  };

  const exportExcel = () => {
    const data = team.map((m) => ({
      Naam: m.name,
      Functie: m.role,
      Tijdslot: m.timeSlot,
      Voltooid: m.photos.filter((p) => p.checked).length + "/9",
    }));

    const worksheet = XLSX.utils.json_to_sheet(data);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Productie");
    XLSX.writeFile(workbook, "bedrijfsfotos_productie.xlsx");
  };

  const exportPDF = () => {
    const doc = new jsPDF();
    doc.text("Bedrijfsfoto's Productie Overzicht", 10, 10);
    team.forEach((m, i) => {
      doc.text(
        `${m.name} - ${m.photos.filter((p) => p.checked).length}/9 voltooid`,
        10,
        20 + i * 10
      );
    });
    doc.save("bedrijfsfotos_productie.pdf");
  };

  return (
    <div className="p-8 grid gap-8">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Bedrijfsfoto’s Productie App</h1>
        <div className="flex gap-4">
          <Button onClick={exportExcel} className="rounded-2xl">
            <Download className="mr-2" size={16} /> Excel
          </Button>
          <Button onClick={exportPDF} className="rounded-2xl">
            <Download className="mr-2" size={16} /> PDF
          </Button>
        </div>
      </div>

      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
        {team.map((member, index) => {
          const completed = member.photos.filter((p) => p.checked).length;
          return (
            <motion.div key={member.name} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <Card className="rounded-2xl shadow-xl">
                <CardContent className="p-6 grid gap-6">
                  <div>
                    <h2 className="text-xl font-semibold">{member.name}</h2>
                    <p className="text-sm text-gray-500">{member.role}</p>
                  </div>

                  <Input
                    placeholder="Tijdslot (bijv. 09:30 - 09:50)"
                    value={member.timeSlot}
                    onChange={(e) => {
                      const updated = [...team];
                      updated[index].timeSlot = e.target.value;
                      setTeam(updated);
                    }}
                  />

                  <Progress value={(completed / 9) * 100} />
                  <p className="text-xs text-gray-500">{completed}/9 foto’s voltooid</p>

                  <div className="grid grid-cols-1 gap-4">
                    {photoStructure.map((photo, i) => (
                      <div key={i} className="rounded-2xl border p-4 grid gap-3">
                        <div className="flex items-center gap-2">
                          <Camera size={16} />
                          <span className="font-medium text-sm">{photo.label}</span>
                          {photo.direction === "links" && <ArrowLeft size={14} />}
                          {photo.direction === "rechts" && <ArrowRight size={14} />}
                          {photo.direction === "center" && <span className="text-xs">Frontaal</span>}
                        </div>

                        {/* Inspiratie voorbeeld */}
                        <img
                          src={`${photo.example}?w=400`}
                          alt="Inspiratie voorbeeld"
                          className="w-full h-40 object-cover rounded-xl"
                        />

                        <Checkbox
                          checked={member.photos[i].checked}
                          onCheckedChange={(value) =>
                            updatePhoto(index, i, { checked: value })
                          }
                        />

                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) =>
                            updatePhoto(index, i, {
                              file: URL.createObjectURL(e.target.files[0]),
                            })
                          }
                          className="text-xs"
                        />

                        {member.photos[i].file && (
                          <img
                            src={member.photos[i].file}
                            alt="preview"
                            className="w-full h-24 object-cover rounded-lg"
                          />
                        )}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
