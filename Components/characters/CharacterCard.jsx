import React from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Pencil, Trash2, ChevronRight } from "lucide-react";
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

export default function CharacterCard({ character, attributeIcons, onEdit, onDelete }) {
  return (
    <Dialog>
      <Card className="group bg-gradient-to-br from-[#1A1625] to-[#0A0612] border border-purple-500/20 hover:border-purple-400/50 rounded-2xl overflow-hidden transition-all">
        {character.avatar_url && (
          <div className="relative h-40 overflow-hidden">
            <img
              src={character.avatar_url}
              alt={character.character_name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1A1625] to-transparent" />
          </div>
        )}
        
        <div className="p-6">
          <div className="flex items-start justify-between mb-3">
            <div className="flex-1">
              <h3 className="text-xl font-bold text-gray-200">{character.character_name}</h3>
              <p className="text-sm text-purple-400">{character.class_name}</p>
            </div>
            <Badge className="bg-amber-500/20 text-amber-300 border-amber-500/30">
              Lvl {character.level}
            </Badge>
          </div>

          {character.backstory && (
            <p className="text-gray-400 text-sm mb-4 line-clamp-2">
              {character.backstory}
            </p>
          )}

          {character.current_attributes && (
            <div className="grid grid-cols-5 gap-2 mb-4">
              {Object.entries(character.current_attributes).map(([attr, value]) => {
                const Icon = attributeIcons[attr];
                return Icon ? (
                  <div key={attr} className="text-center">
                    <Icon className="w-4 h-4 mx-auto mb-1 text-purple-400" />
                    <p className="text-xs font-medium text-gray-300">{value}</p>
                  </div>
                ) : null;
              })}
            </div>
          )}

          <div className="flex gap-2">
            <DialogTrigger asChild>
              <Button variant="outline" size="sm" className="flex-1 border-purple-500/30 hover:bg-purple-500/10">
                <ChevronRight className="w-4 h-4 mr-1" />
                View
              </Button>
            </DialogTrigger>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onEdit(character)}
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
                  <AlertDialogTitle className="text-gray-200">Delete Character?</AlertDialogTitle>
                  <AlertDialogDescription>
                    Are you sure you want to delete {character.character_name}? This action cannot be undone.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel className="bg-[#0A0612] border-purple-500/30">Cancel</AlertDialogCancel>
                  <AlertDialogAction
                    onClick={() => onDelete(character.id)}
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

      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto bg-[#1A1625] border-purple-500/30">
        <DialogHeader>
          <DialogTitle className="text-3xl font-bold bg-gradient-to-r from-purple-300 to-amber-300 bg-clip-text text-transparent">
            {character.character_name}
          </DialogTitle>
          <div className="flex items-center gap-2 mt-2">
            <Badge className="bg-purple-500/20 text-purple-300 border-purple-500/30">
              {character.class_name}
            </Badge>
            <Badge className="bg-amber-500/20 text-amber-300 border-amber-500/30">
              Level {character.level}
            </Badge>
          </div>
        </DialogHeader>

        {character.avatar_url && (
          <div className="w-full h-64 rounded-xl overflow-hidden mb-6">
            <img
              src={character.avatar_url}
              alt={character.character_name}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        <div className="space-y-6">
          {character.backstory && (
            <div>
              <h4 className="text-xl font-semibold text-gray-200 mb-2">Backstory</h4>
              <p className="text-gray-400 leading-relaxed">{character.backstory}</p>
            </div>
          )}

          {character.current_attributes && (
            <div>
              <h4 className="text-xl font-semibold text-gray-200 mb-3">Attributes</h4>
              <div className="grid grid-cols-5 gap-4">
                {Object.entries(character.current_attributes).map(([attr, value]) => {
                  const Icon = attributeIcons[attr];
                  return Icon ? (
                    <div key={attr} className="bg-purple-500/10 border border-purple-500/20 rounded-lg p-4 text-center">
                      <Icon className="w-6 h-6 mx-auto mb-2 text-purple-400" />
                      <p className="text-xs text-gray-400 capitalize mb-1">{attr}</p>
                      <p className="text-2xl font-bold text-gray-200">{value}</p>
                    </div>
                  ) : null;
                })}
              </div>
            </div>
          )}

          {character.equipment && character.equipment.length > 0 && (
            <div>
              <h4 className="text-xl font-semibold text-gray-200 mb-3">Equipment</h4>
              <div className="space-y-2">
                {character.equipment.map((item, index) => (
                  <div key={index} className="bg-purple-500/10 border border-purple-500/20 rounded-lg p-3">
                    <p className="text-gray-300">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}