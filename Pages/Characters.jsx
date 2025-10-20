import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { User, Plus, Swords, Shield, Sparkles, Target, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import CharacterCard from "../components/characters/CharacterCard";
import CharacterForm from "../components/characters/CharacterForm";
import { Skeleton } from "@/components/ui/skeleton";

const attributeIcons = {
  strength: Swords,
  dexterity: Target,
  intelligence: Sparkles,
  wisdom: Shield,
  vitality: Heart,
};

export default function Characters() {
  const [showForm, setShowForm] = useState(false);
  const [editingCharacter, setEditingCharacter] = useState(null);
  const queryClient = useQueryClient();

  const { data: characters, isLoading } = useQuery({
    queryKey: ['characters'],
    queryFn: () => base44.entities.Character.list('-created_date'),
    initialData: [],
  });

  const { data: classes } = useQuery({
    queryKey: ['classes'],
    queryFn: () => base44.entities.CharacterClass.list(),
    initialData: [],
  });

  const createMutation = useMutation({
    mutationFn: (data) => base44.entities.Character.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['characters'] });
      setShowForm(false);
      setEditingCharacter(null);
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => base44.entities.Character.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['characters'] });
      setShowForm(false);
      setEditingCharacter(null);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => base44.entities.Character.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['characters'] });
    },
  });

  const handleEdit = (character) => {
    setEditingCharacter(character);
    setShowForm(true);
  };

  const handleSubmit = (data) => {
    if (editingCharacter) {
      updateMutation.mutate({ id: editingCharacter.id, data });
    } else {
      createMutation.mutate(data);
    }
  };

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-500/10 border border-purple-500/30 rounded-full mb-4">
              <User className="w-4 h-4 text-purple-400" />
              <span className="text-sm text-purple-300">Your Characters</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-purple-400 to-amber-400 bg-clip-text text-transparent">
                My Characters
              </span>
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl">
              Create and manage your characters in the world of Ashyn Zadius.
            </p>
          </div>
          <Button
            onClick={() => {
              setEditingCharacter(null);
              setShowForm(!showForm);
            }}
            className="bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-500 hover:to-purple-600 text-white rounded-xl shadow-lg shadow-purple-500/30"
          >
            <Plus className="w-5 h-5 mr-2" />
            New Character
          </Button>
        </div>

        {showForm && (
          <CharacterForm
            character={editingCharacter}
            classes={classes}
            onSubmit={handleSubmit}
            onCancel={() => {
              setShowForm(false);
              setEditingCharacter(null);
            }}
            isSubmitting={createMutation.isPending || updateMutation.isPending}
          />
        )}

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-[#1A1625] border border-purple-500/20 rounded-2xl p-6">
                <Skeleton className="h-40 w-full mb-4 bg-purple-500/10" />
                <Skeleton className="h-8 w-3/4 mb-2 bg-purple-500/10" />
                <Skeleton className="h-4 w-full bg-purple-500/10" />
              </div>
            ))}
          </div>
        ) : characters.length === 0 ? (
          <div className="text-center py-20">
            <User className="w-16 h-16 mx-auto mb-4 text-purple-400 opacity-50" />
            <h3 className="text-2xl font-semibold text-gray-300 mb-2">No Characters Yet</h3>
            <p className="text-gray-500 mb-6">Create your first character to begin your adventure!</p>
            <Button
              onClick={() => setShowForm(true)}
              className="bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-500 hover:to-purple-600 text-white"
            >
              <Plus className="w-5 h-5 mr-2" />
              Create Character
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {characters.map((character) => (
              <CharacterCard
                key={character.id}
                character={character}
                attributeIcons={attributeIcons}
                onEdit={handleEdit}
                onDelete={(id) => deleteMutation.mutate(id)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}