import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Swords, Shield, Sparkles, Zap, Target, Heart, Plus } from "lucide-react";
import ClassCard from "../components/classes/ClassCard";
import ClassForm from "../components/classes/ClassForm";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";

const attributeIcons = {
  Strength: Swords,
  Dexterity: Target,
  Intelligence: Sparkles,
  Wisdom: Shield,
  Vitality: Heart,
};

export default function Classes() {
  const [showForm, setShowForm] = useState(false);
  const [editingClass, setEditingClass] = useState(null);
  const queryClient = useQueryClient();

  const { data: classes, isLoading } = useQuery({
    queryKey: ['classes'],
    queryFn: () => base44.entities.CharacterClass.list(),
    initialData: [],
  });

  const createMutation = useMutation({
    mutationFn: (data) => base44.entities.CharacterClass.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['classes'] });
      setShowForm(false);
      setEditingClass(null);
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => base44.entities.CharacterClass.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['classes'] });
      setShowForm(false);
      setEditingClass(null);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => base44.entities.CharacterClass.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['classes'] });
    },
  });

  const handleEdit = (classData) => {
    setEditingClass(classData);
    setShowForm(true);
  };

  const handleSubmit = (data) => {
    if (editingClass) {
      updateMutation.mutate({ id: editingClass.id, data });
    } else {
      createMutation.mutate(data);
    }
  };

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-500/10 border border-purple-500/30 rounded-full mb-6">
              <Swords className="w-4 h-4 text-purple-400" />
              <span className="text-sm text-purple-300">Character Classes</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-purple-400 to-amber-400 bg-clip-text text-transparent">
                Choose Your Path
              </span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl">
              Each class in Ashyn Zadius offers a unique playstyle and role in combat.
            </p>
          </div>
          <Button
            onClick={() => {
              setEditingClass(null);
              setShowForm(!showForm);
            }}
            className="bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-500 hover:to-purple-600 text-white rounded-xl"
          >
            <Plus className="w-5 h-5 mr-2" />
            Add Class
          </Button>
        </div>

        {showForm && (
          <ClassForm
            classData={editingClass}
            onSubmit={handleSubmit}
            onCancel={() => {
              setShowForm(false);
              setEditingClass(null);
            }}
            isSubmitting={createMutation.isPending || updateMutation.isPending}
          />
        )}

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-[#1A1625] border border-purple-500/20 rounded-2xl p-6">
                <Skeleton className="h-48 w-full mb-4 bg-purple-500/10" />
                <Skeleton className="h-8 w-3/4 mb-2 bg-purple-500/10" />
                <Skeleton className="h-4 w-full mb-2 bg-purple-500/10" />
                <Skeleton className="h-4 w-5/6 bg-purple-500/10" />
              </div>
            ))}
          </div>
        ) : classes.length === 0 ? (
          <div className="text-center py-20">
            <Zap className="w-16 h-16 mx-auto mb-4 text-purple-400 opacity-50" />
            <h3 className="text-2xl font-semibold text-gray-300 mb-2">No Classes Yet</h3>
            <p className="text-gray-500">Character classes will be revealed soon...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {classes.map((classData) => (
              <ClassCard
                key={classData.id}
                classData={classData}
                attributeIcons={attributeIcons}
                onEdit={handleEdit}
                onDelete={(id) => deleteMutation.mutate(id)}
              />
            ))}
          </div>
        )}

        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-gradient-to-br from-purple-900/20 to-[#1A1625] border border-purple-500/30 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-purple-300 mb-4">Attribute System</h3>
            <div className="space-y-3">
              {Object.entries(attributeIcons).map(([name, Icon]) => (
                <div key={name} className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center">
                    <Icon className="w-5 h-5 text-purple-400" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-200">{name}</p>
                    <p className="text-sm text-gray-500">Primary combat attribute</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-amber-900/20 to-[#1A1625] border border-amber-500/30 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-amber-300 mb-4">Class Roles</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-amber-500/20 rounded-lg flex items-center justify-center">
                  <Shield className="w-5 h-5 text-amber-400" />
                </div>
                <div>
                  <p className="font-medium text-gray-200">Tank</p>
                  <p className="text-sm text-gray-500">Absorbs damage and protects allies</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-amber-500/20 rounded-lg flex items-center justify-center">
                  <Swords className="w-5 h-5 text-amber-400" />
                </div>
                <div>
                  <p className="font-medium text-gray-200">DPS</p>
                  <p className="text-sm text-gray-500">Deals high damage to enemies</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-amber-500/20 rounded-lg flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-amber-400" />
                </div>
                <div>
                  <p className="font-medium text-gray-200">Support</p>
                  <p className="text-sm text-gray-500">Heals and buffs team members</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}