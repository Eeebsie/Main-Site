
import React from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ChevronRight, Pencil, Trash2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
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

export default function LoreCard({ entry, categoryIcons, onEdit, onDelete }) {
  const CategoryIcon = categoryIcons[entry.category] || categoryIcons.Character;

  const categoryColors = {
    Region: "bg-green-500/20 text-green-300 border-green-500/30",
    History: "bg-blue-500/20 text-blue-300 border-blue-500/30",
    Faction: "bg-red-500/20 text-red-300 border-red-500/30",
    Legend: "bg-purple-500/20 text-purple-300 border-purple-500/30",
    Character: "bg-amber-500/20 text-amber-300 border-amber-500/30",
  };

  return (
    <Dialog>
      <Card className="group bg-gradient-to-br from-[#1A1625] to-[#0A0612] border border-amber-500/20 hover:border-amber-400/50 rounded-2xl overflow-hidden transition-all">
        {entry.image_url && (
          <div className="relative h-40 overflow-hidden">
            <img
              src={entry.image_url}
              alt={entry.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1A1625] to-transparent" />
            {entry.category && (
              <div className="absolute top-3 right-3">
                <Badge className={`${categoryColors[entry.category]} border`}>
                  <CategoryIcon className="w-3 h-3 mr-1" />
                  {entry.category}
                </Badge>
              </div>
            )}
          </div>
        )}
        
        <div className="p-6">
          {!entry.image_url && entry.category && (
            <Badge className={`${categoryColors[entry.category]} border mb-3`}>
              <CategoryIcon className="w-3 h-3 mr-1" />
              {entry.category}
            </Badge>
          )}
          
          <h3 className="text-xl font-bold text-gray-200 mb-2 group-hover:text-amber-300 transition-colors">
            {entry.title}
          </h3>

          <p className="text-gray-400 text-sm line-clamp-3 mb-4">
            {entry.excerpt || entry.content}
          </p>

          <div className="flex gap-2 mt-4">
            <DialogTrigger asChild>
              <Button variant="outline" size="sm" className="flex-1 border-amber-500/30 hover:bg-amber-500/10">
                Read More
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </DialogTrigger>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onEdit(entry)}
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
                  <AlertDialogTitle className="text-gray-200">Delete Entry?</AlertDialogTitle>
                  <AlertDialogDescription>
                    Are you sure you want to delete {entry.title}? This action cannot be undone.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel className="bg-[#0A0612] border-amber-500/30">Cancel</AlertDialogCancel>
                  <AlertDialogAction
                    onClick={() => onDelete(entry.id)}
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

      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto bg-[#1A1625] border-amber-500/30">
        <DialogHeader>
          <div className="flex items-center gap-3 mb-2">
            <Badge className={`${categoryColors[entry.category]} border`}>
              <CategoryIcon className="w-3 h-3 mr-1" />
              {entry.category}
            </Badge>
          </div>
          <DialogTitle className="text-3xl font-bold bg-gradient-to-r from-amber-300 to-purple-300 bg-clip-text text-transparent">
            {entry.title}
          </DialogTitle>
        </DialogHeader>

        {entry.image_url && (
          <div className="w-full h-64 rounded-xl overflow-hidden mb-6">
            <img
              src={entry.image_url}
              alt={entry.title}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        <div className="prose prose-invert max-w-none">
          <p className="text-gray-300 leading-relaxed whitespace-pre-wrap">
            {entry.content}
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
