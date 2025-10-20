
import React from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ChevronRight, Star, Pencil, Trash2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

export default function ClassCard({ classData, attributeIcons, onEdit, onDelete }) {
  const AttributeIcon = attributeIcons[classData.primary_attribute] || Star;

  const roleColors = {
    Tank: "bg-blue-500/20 text-blue-300 border-blue-500/30",
    DPS: "bg-red-500/20 text-red-300 border-red-500/30",
    Support: "bg-green-500/20 text-green-300 border-green-500/30",
    Hybrid: "bg-purple-500/20 text-purple-300 border-purple-500/30",
  };

  const difficultyColors = {
    Beginner: "bg-green-500/20 text-green-300",
    Intermediate: "bg-yellow-500/20 text-yellow-300",
    Advanced: "bg-orange-500/20 text-orange-300",
    Master: "bg-red-500/20 text-red-300",
  };

  return (
    <Dialog>
      <Card className="group bg-gradient-to-br from-[#1A1625] to-[#0A0612] border border-purple-500/20 hover:border-purple-400/50 rounded-2xl overflow-hidden transition-all">
        {classData.image_url && (
          <div className="relative h-48 overflow-hidden">
            <img
              src={classData.image_url}
              alt={classData.name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1A1625] to-transparent" />
          </div>
        )}
        
        <div className="p-6">
          <div className="flex items-start justify-between mb-3">
            <div className="flex-1">
              <h3 className="text-2xl font-bold bg-gradient-to-r from-purple-300 to-amber-300 bg-clip-text text-transparent mb-1">
                {classData.name}
              </h3>
              {classData.title && (
                <p className="text-sm text-gray-400 italic">{classData.title}</p>
              )}
            </div>
            <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center">
              <AttributeIcon className="w-6 h-6 text-purple-400" />
            </div>
          </div>

          <p className="text-gray-400 text-sm mb-4 line-clamp-3">
            {classData.description}
          </p>

          <div className="flex flex-wrap gap-2 mb-4">
            {classData.role && (
              <Badge className={`${roleColors[classData.role]} border`}>
                {classData.role}
              </Badge>
            )}
            {classData.difficulty && (
              <Badge className={difficultyColors[classData.difficulty]}>
                {classData.difficulty}
              </Badge>
            )}
          </div>

          <div className="flex gap-2 mt-4">
            <DialogTrigger asChild>
              <Button variant="outline" size="sm" className="flex-1 border-purple-500/30 hover:bg-purple-500/10">
                View Details
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </DialogTrigger>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onEdit(classData)}
              className="border-blue-500/30 hover:bg-blue-500/10"
            >
              <Pencil className="w-4 h-4" />
            </Button>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button
                  variant="outline"
                  size="sm"
                  className="border-red-500/30 hover:bg-red-500/10"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
                              </AlertDialogTrigger>
              <AlertDialogContent className="bg-[#1A1625] border-red-500/30">
                <AlertDialogHeader>
                  <AlertDialogTitle className="text-gray-200">Delete Class?</AlertDialogTitle>
                  <AlertDialogDescription>
                    Are you sure you want to delete {classData.name}? This action cannot be undone.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel className="bg-[#0A0612] border-purple-500/30">Cancel</AlertDialogCancel>
                  <AlertDialogAction
                    onClick={() => onDelete(classData.id)}
                    className="bg-red-600 hover:bg-red-700"
                  >
                    Delete
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </div>
      </Card>

      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto bg-[#1A1625] border-purple-500/30">
        <DialogHeader>
          <DialogTitle className="text-3xl font-bold bg-gradient-to-r from-purple-300 to-amber-300 bg-clip-text text-transparent">
            {classData.name}
          </DialogTitle>
        </DialogHeader>

        {classData.image_url && (
          <div className="w-full h-64 rounded-xl overflow-hidden mb-6">
            <img
              src={classData.image_url}
              alt={classData.name}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        <div className="space-y-6">
          {classData.title && (
            <p className="text-lg text-purple-300 italic">{classData.title}</p>
          )}

          <div>
            <h4 className="text-xl font-semibold text-gray-200 mb-2">Description</h4>
            <p className="text-gray-400">{classData.description}</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-500 mb-1">Primary Attribute</p>
              <div className="flex items-center gap-2">
                <AttributeIcon className="w-5 h-5 text-purple-400" />
                <span className="text-gray-200 font-medium">{classData.primary_attribute}</span>
              </div>
            </div>
            <div>
              <p className="text-sm text-gray-500 mb-1">Role</p>
              <Badge className={`${roleColors[classData.role]} border`}>
                {classData.role}
              </Badge>
            </div>
          </div>

          {classData.abilities && classData.abilities.length > 0 && (
            <div>
              <h4 className="text-xl font-semibold text-gray-200 mb-3">Abilities</h4>
              <div className="space-y-3">
                {classData.abilities.map((ability, index) => (
                  <div key={index} className="bg-purple-500/10 border border-purple-500/20 rounded-lg p-4">
                    <div className="flex items-start justify-between mb-2">
                      <h5 className="font-semibold text-purple-300">{ability.name}</h5>
                      {ability.type && (
                        <Badge variant="outline" className="text-xs">
                          {ability.type}
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-gray-400">{ability.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {classData.lore && (
            <div>
              <h4 className="text-xl font-semibold text-gray-200 mb-2">Lore</h4>
              <p className="text-gray-400 leading-relaxed">{classData.lore}</p>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
