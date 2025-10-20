import React from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, ChevronRight } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export default function BuildCard({ build, attributeIcons }) {
  const playstyleColors = {
    Aggressive: "bg-red-500/20 text-red-300 border-red-500/30",
    Defensive: "bg-blue-500/20 text-blue-300 border-blue-500/30",
    Balanced: "bg-green-500/20 text-green-300 border-green-500/30",
    Support: "bg-purple-500/20 text-purple-300 border-purple-500/30",
    "Glass Cannon": "bg-orange-500/20 text-orange-300 border-orange-500/30",
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Card className="group bg-gradient-to-br from-[#1A1625] to-[#0A0612] border border-purple-500/20 hover:border-purple-400/50 rounded-2xl p-6 cursor-pointer transition-all transform hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/20">
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <h3 className="text-xl font-bold text-gray-200 group-hover:text-purple-300 transition-colors mb-1">
                {build.build_name}
              </h3>
              <p className="text-sm text-purple-400">{build.class_name}</p>
            </div>
            {build.difficulty_rating && (
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < build.difficulty_rating
                        ? 'text-amber-400 fill-amber-400'
                        : 'text-gray-600'
                    }`}
                  />
                ))}
              </div>
            )}
          </div>

          <p className="text-gray-400 text-sm mb-4 line-clamp-2">
            {build.description}
          </p>

          {build.playstyle && (
            <Badge className={`${playstyleColors[build.playstyle]} border mb-4`}>
              {build.playstyle}
            </Badge>
          )}

          {build.attribute_points && (
            <div className="grid grid-cols-5 gap-2 mb-4">
              {Object.entries(build.attribute_points).map(([attr, value]) => {
                const Icon = attributeIcons[attr] || Star;
                return (
                  <div key={attr} className="text-center">
                    <Icon className="w-4 h-4 mx-auto mb-1 text-purple-400" />
                    <p className="text-xs font-medium text-gray-300">{value}</p>
                  </div>
                );
              })}
            </div>
          )}

          <div className="flex items-center text-purple-400 text-sm font-medium group-hover:text-purple-300 transition-colors">
            View Build
            <ChevronRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" />
          </div>
        </Card>
      </DialogTrigger>

      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto bg-[#1A1625] border-purple-500/30">
        <DialogHeader>
          <DialogTitle className="text-3xl font-bold bg-gradient-to-r from-purple-300 to-amber-300 bg-clip-text text-transparent">
            {build.build_name}
          </DialogTitle>
          <p className="text-purple-400 text-lg">{build.class_name}</p>
        </DialogHeader>

        <div className="space-y-6">
          <div>
            <h4 className="text-xl font-semibold text-gray-200 mb-2">Description</h4>
            <p className="text-gray-400">{build.description}</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {build.playstyle && (
              <div>
                <p className="text-sm text-gray-500 mb-1">Playstyle</p>
                <Badge className={`${playstyleColors[build.playstyle]} border`}>
                  {build.playstyle}
                </Badge>
                              </div>
            )}
            {build.difficulty_rating && (
              <div>
                <p className="text-sm text-gray-500 mb-1">Difficulty</p>
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < build.difficulty_rating
                          ? 'text-amber-400 fill-amber-400'
                          : 'text-gray-600'
                      }`}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>

          {build.attribute_points && (
            <div>
              <h4 className="text-xl font-semibold text-gray-200 mb-3">Attribute Distribution</h4>
              <div className="grid grid-cols-5 gap-4">
                {Object.entries(build.attribute_points).map(([attr, value]) => {
                  const Icon = attributeIcons[attr] || Star;
                  return (
                    <div key={attr} className="bg-purple-500/10 border border-purple-500/20 rounded-lg p-4 text-center">
                      <Icon className="w-6 h-6 mx-auto mb-2 text-purple-400" />
                      <p className="text-xs text-gray-400 capitalize mb-1">{attr}</p>
                      <p className="text-2xl font-bold text-gray-200">{value}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {build.recommended_abilities && build.recommended_abilities.length > 0 && (
            <div>
              <h4 className="text-xl font-semibold text-gray-200 mb-3">Recommended Abilities</h4>
              <div className="space-y-2">
                {build.recommended_abilities.map((ability, index) => (
                  <div key={index} className="bg-purple-500/10 border border-purple-500/20 rounded-lg p-3">
                    <p className="text-gray-300">{ability}</p>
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