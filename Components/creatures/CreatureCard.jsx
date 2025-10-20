import React from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Pencil, Trash2, ChevronRight, Star } from "lucide-react";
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

const typeColors = {
  Beast: "bg-green-500/20 text-green-300 border-green-500/30",
  Undead: "bg-purple-500/20 text-purple-300 border-purple-500/30",
  Demon: "bg-red-500/20 text-red-300 border-red-500/30",
  Dragon: "bg-orange-500/20 text-orange-300 border-orange-500/30",
  Elemental: "bg-blue-500/20 text-blue-300 border-blue-500/30",
  Construct: "bg-gray-500/20 text-gray-300 border-gray-500/30",
  Aberration: "bg-pink-500/20 text-pink-300 border-pink-500/30",
  Humanoid: "bg-amber-500/20 text-amber-300 border-amber-500/30",
};

export default function CreatureCard({ creature, onEdit, onDelete }) {
  return (
    <Dialog>
      <Card className="group bg-gradient-to-br from-[#1A1625] to-[#0A0612] border border-red-500/20 hover:border-red-400/50 rounded-2xl overflow-hidden transition-all">
        {creature.image_url && (
          <div className="relative h-40 overflow-hidden">
            <img
              src={creature.image_url}
              alt={creature.name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1A1625] to-transparent" />
          </div>
        )}
        
        <div className="p-6">
          <div className="flex items-start justify-between mb-3">
            <div className="flex-1">
              <h3 className="text-xl font-bold text-gray-200">{creature.name}</h3>
              <div className="flex items-center gap-2 mt-1">
                {creature.type && (
                  <Badge className={`${typeColors[creature.type]} border text-xs`}>
                    {creature.type}
                  </Badge>
                )}
                {creature.challenge_rating && (
                  <div className="flex items-center gap-1">
                    <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                    <span className="text-xs text-gray-400">CR {creature.challenge_rating}</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          <p className="text-gray-400 text-sm mb-4 line-clamp-3">
            {creature.description}
          </p>

          <div className="flex gap-2">
            <DialogTrigger asChild>
              <Button variant="outline" size="sm" className="flex-1 border-red-500/30 hover:bg-red-500/10">
                <ChevronRight className="w-4 h-4 mr-1" />
                View
              </Button>
            </DialogTrigger>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onEdit(creature)}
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
                  <AlertDialogTitle className="text-gray-200">Delete Creature?</AlertDialogTitle>
                  <AlertDialogDescription>
                    Are you sure you want to delete {creature.name}? This action cannot be undone.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel className="bg-[#0A0612] border-purple-500/30">Cancel</AlertDialogCancel>
                  <AlertDialogAction
                    onClick={() => onDelete(creature.id)}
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

      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto bg-[#1A1625] border-red-500/30">
        <DialogHeader>
          <DialogTitle className="text-3xl font-bold bg-gradient-to-r from-red-300 to-purple-300 bg-clip-text text-transparent">
            {creature.name}
          </DialogTitle>
          <div className="flex items-center gap-2 mt-2">
            {creature.type && (
              <Badge className={`${typeColors[creature.type]} border`}>
                {creature.type}
              </Badge>
            )}
            {creature.challenge_rating && (
              <Badge className="bg-amber-500/20 text-amber-300 border-amber-500/30">
                Challenge Rating: {creature.challenge_rating}
              </Badge>
            )}
          </div>
        </DialogHeader>


        {creature.image_url && (
          <div className="w-full h-64 rounded-xl overflow-hidden mb-6">
            <img
              src={creature.image_url}
              alt={creature.name}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        <div className="space-y-6">
          <div>
            <h4 className="text-xl font-semibold text-gray-200 mb-2">Description</h4>
            <p className="text-gray-400 leading-relaxed">{creature.description}</p>
          </div>

          {creature.habitat && (
            <div>
              <h4 className="text-xl font-semibold text-gray-200 mb-2">Habitat</h4>
              <p className="text-gray-400">{creature.habitat}</p>
            </div>
          )}

          {creature.abilities && creature.abilities.length > 0 && (
            <div>
              <h4 className="text-xl font-semibold text-gray-200 mb-3">Abilities</h4>
              <div className="space-y-3">
                {creature.abilities.map((ability, index) => (
                  <div key={index} className="bg-red-500/10 border border-red-500/20 rounded-lg p-4">
                    <h5 className="font-semibold text-red-300 mb-1">{ability.name}</h5>
                    <p className="text-sm text-gray-400">{ability.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {creature.loot && creature.loot.length > 0 && (
            <div>
              <h4 className="text-xl font-semibold text-gray-200 mb-3">Loot</h4>
              <div className="flex flex-wrap gap-2">
                {creature.loot.map((item, index) => (
                  <Badge key={index} variant="outline" className="bg-amber-500/10 border-amber-500/30 text-amber-300">
                    {item}
                  </Badge>
                ))}
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}