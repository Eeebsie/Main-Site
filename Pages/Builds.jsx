import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Scroll, Plus, Swords, Shield, Sparkles, Target, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import BuildCard from "../components/builds/BuildCard";
import BuildForm from "../components/builds/BuildForm";
import { Skeleton } from "@/components/ui/skeleton";

const attributeIcons = {
  strength: Swords,
  dexterity: Target,
  intelligence: Sparkles,
  wisdom: Shield,
  vitality: Heart,
};

export default function Builds() {
  const [showForm, setShowForm] = useState(false);
  const queryClient = useQueryClient();

  const { data: builds, isLoading } = useQuery({
    queryKey: ['builds'],
    queryFn: () => base44.entities.CharacterBuild.list('-created_date'),
    initialData: [],
  });

  const createBuildMutation = useMutation({
    mutationFn: (buildData) => base44.entities.CharacterBuild.create(buildData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['builds'] });
      setShowForm(false);
    },
  });

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-500/10 border border-purple-500/30 rounded-full mb-4">
              <Scroll className="w-4 h-4 text-purple-400" />
              <span className="text-sm text-purple-300">Character Builds</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-purple-400 to-amber-400 bg-clip-text text-transparent">
                Community Builds
              </span>
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl">
              Discover optimized character builds from the community or share your own strategies.
            </p>
          </div>
          <Button
            onClick={() => setShowForm(!showForm)}
            className="bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-500 hover:to-purple-600 text-white rounded-xl shadow-lg shadow-purple-500/30"
          >
            <Plus className="w-5 h-5 mr-2" />
            Create Build
          </Button>
        </div>

        {/* Build Form */}
        {showForm && (
          <BuildForm
            onSubmit={(data) => createBuildMutation.mutate(data)}
            onCancel={() => setShowForm(false)}
            isSubmitting={createBuildMutation.isPending}
          />
        )}

        {/* Builds Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-[#1A1625] border border-purple-500/20 rounded-2xl p-6">
                <Skeleton className="h-8 w-3/4 mb-4 bg-purple-500/10" />
                <Skeleton className="h-4 w-full mb-2 bg-purple-500/10" />
                <Skeleton className="h-4 w-5/6 mb-4 bg-purple-500/10" />
                <Skeleton className="h-20 w-full bg-purple-500/10" />
              </div>
            ))}
          </div>
        ) : builds.length === 0 ? (
          <div className="text-center py-20">
            <Scroll className="w-16 h-16 mx-auto mb-4 text-purple-400 opacity-50" />
            <h3 className="text-2xl font-semibold text-gray-300 mb-2">No Builds Yet</h3>
            <p className="text-gray-500 mb-6">Be the first to share your character build!</p>
            <Button
              onClick={() => setShowForm(true)}
              className="bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-500 hover:to-purple-600 text-white"
            >
              <Plus className="w-5 h-5 mr-2" />
              Create First Build
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {builds.map((build) => (
              <BuildCard 
                key={build.id} 
                build={build}
                attributeIcons={attributeIcons}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}