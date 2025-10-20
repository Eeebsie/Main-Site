import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Skull, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import CreatureCard from "../components/creatures/CreatureCard";
import CreatureForm from "../components/creatures/CreatureForm";
import { Skeleton } from "@/components/ui/skeleton";

export default function Creatures() {
  const [showForm, setShowForm] = useState(false);
  const [editingCreature, setEditingCreature] = useState(null);
  const [selectedType, setSelectedType] = useState("all");
  const queryClient = useQueryClient();

  const { data: creatures, isLoading } = useQuery({
    queryKey: ['creatures'],
    queryFn: () => base44.entities.Creature.list('-challenge_rating'),
    initialData: [],
  });

  const createMutation = useMutation({
    mutationFn: (data) => base44.entities.Creature.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['creatures'] });
      setShowForm(false);
      setEditingCreature(null);
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => base44.entities.Creature.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['creatures'] });
      setShowForm(false);
      setEditingCreature(null);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => base44.entities.Creature.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['creatures'] });
    },
  });

  const handleEdit = (creature) => {
    setEditingCreature(creature);
    setShowForm(true);
  };

  const handleSubmit = (data) => {
    if (editingCreature) {
      updateMutation.mutate({ id: editingCreature.id, data });
    } else {
      createMutation.mutate(data);
    }
  };

  const filteredCreatures = selectedType === "all" 
    ? creatures 
    : creatures.filter(c => c.type === selectedType);

  const types = ["all", ...new Set(creatures.map(c => c.type).filter(Boolean))];

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-500/10 border border-red-500/30 rounded-full mb-4">
              <Skull className="w-4 h-4 text-red-400" />
              <span className="text-sm text-red-300">Bestiary</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-red-400 to-purple-400 bg-clip-text text-transparent">
                Creatures of Ashyn Zadius
              </span>
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl">
              Discover the dangerous beasts, mystical beings, and fearsome monsters that roam the world.
            </p>
          </div>
          <Button
            onClick={() => {
              setEditingCreature(null);
              setShowForm(!showForm);
            }}
            className="bg-gradient-to-r from-red-600 to-red-500 hover:from-red-500 hover:to-red-600 text-white rounded-xl shadow-lg shadow-red-500/30"
          >
            <Plus className="w-5 h-5 mr-2" />
            Add Creature
          </Button>
        </div>

        <Tabs value={selectedType} onValueChange={setSelectedType} className="mb-8">
          <TabsList className="bg-[#1A1625] border border-purple-500/20 flex-wrap h-auto justify-center">
            {types.map((type) => (
              <TabsTrigger
                key={type}
                value={type}
                className="data-[state=active]:bg-red-500/20 data-[state=active]:text-red-300"
              >
                {type === "all" ? "All" : type}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>

        {showForm && (
          <CreatureForm
                      creature={editingCreature}
            onSubmit={handleSubmit}
            onCancel={() => {
              setShowForm(false);
              setEditingCreature(null);
            }}
            isSubmitting={createMutation.isPending || updateMutation.isPending}
          />
        )}

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-[#1A1625] border border-red-500/20 rounded-2xl p-6">
                <Skeleton className="h-40 w-full mb-4 bg-red-500/10" />
                <Skeleton className="h-8 w-3/4 mb-2 bg-red-500/10" />
                <Skeleton className="h-4 w-full bg-red-500/10" />
              </div>
            ))}
          </div>
        ) : filteredCreatures.length === 0 ? (
          <div className="text-center py-20">
            <Skull className="w-16 h-16 mx-auto mb-4 text-red-400 opacity-50" />
            <h3 className="text-2xl font-semibold text-gray-300 mb-2">No Creatures Yet</h3>
            <p className="text-gray-500 mb-6">Add creatures to populate your bestiary!</p>
            <Button
              onClick={() => setShowForm(true)}
              className="bg-gradient-to-r from-red-600 to-red-500 hover:from-red-500 hover:to-red-600 text-white"
            >
              <Plus className="w-5 h-5 mr-2" />
              Add First Creature
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCreatures.map((creature) => (
              <CreatureCard
                key={creature.id}
                creature={creature}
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