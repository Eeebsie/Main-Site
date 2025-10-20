import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { BookOpen, MapPin, History, Users, Scroll, Search, Plus } from "lucide-react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import LoreCard from "../components/lore/LoreCard";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import LoreForm from "../components/lore/LoreForm";

const categoryIcons = {
  Region: MapPin,
  History: History,
  Faction: Users,
  Legend: Scroll,
  Character: Users,
};

export default function Lore() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingEntry, setEditingEntry] = useState(null);
  const queryClient = useQueryClient();

  const { data: loreEntries, isLoading } = useQuery({
    queryKey: ['lore'],
    queryFn: () => base44.entities.LoreEntry.list('-created_date'),
    initialData: [],
  });

  const createMutation = useMutation({
    mutationFn: (data) => base44.entities.LoreEntry.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['lore'] });
      setShowForm(false);
      setEditingEntry(null);
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => base44.entities.LoreEntry.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['lore'] });
      setShowForm(false);
      setEditingEntry(null);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => base44.entities.LoreEntry.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['lore'] });
    },
  });

  const handleEdit = (entry) => {
    setEditingEntry(entry);
    setShowForm(true);
  };

  const handleSubmit = (data) => {
    if (editingEntry) {
      updateMutation.mutate({ id: editingEntry.id, data });
    } else {
      createMutation.mutate(data);
    }
  };

  const filteredEntries = loreEntries.filter(entry => {
    const matchesCategory = selectedCategory === "all" || entry.category === selectedCategory;
    const matchesSearch = entry.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         entry.content?.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const categories = ["all", ...new Set(loreEntries.map(e => e.category).filter(Boolean))];

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-500/10 border border-amber-500/30 rounded-full mb-6">
              <BookOpen className="w-4 h-4 text-amber-400" />
              <span className="text-sm text-amber-300">Chronicles of Ashyn Zadius</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-amber-400 to-purple-400 bg-clip-text text-transparent">
                The Lore
              </span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl">
              Delve into the rich history, legendary tales, and mysterious lands of Ashyn Zadius.
            </p>
          </div>
          <Button
            onClick={() => {
              setEditingEntry(null);
              setShowForm(!showForm);
            }}
            className="bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-white rounded-xl"
          >
            <Plus className="w-5 h-5 mr-2" />
            Add Entry
          </Button>
        </div>

        <div className="mb-8 space-y-4">
          <div className="relative max-w-xl mx-auto">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <Input
              type="text"
              placeholder="Search lore entries..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 bg-[#1A1625] border-purple-500/30 text-gray-200 placeholder:text-gray-500 focus:border-purple-400"
            />
          </div>

          <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="w-full">
            <TabsList className="bg-[#1A1625] border border-purple-500/20 flex-wrap h-auto justify-center">
              {categories.map((category) => {
                const Icon = categoryIcons[category] || BookOpen;
                return (
                  <TabsTrigger
                    key={category}
                    value={category}
                    className="data-[state=active]:bg-purple-500/20 data-[state=active]:text-purple-300"
                  >
                    <Icon className="w-4 h-4 mr-2" />
                    {category === "all" ? "All" : category}
                  </TabsTrigger>
                );
              })}
            </TabsList>
          </Tabs>
        </div>

        {showForm && (
          <LoreForm
            entry={editingEntry}
            onSubmit={handleSubmit}
            onCancel={() => {
              setShowForm(false);
              setEditingEntry(null);
            }}
            isSubmitting={createMutation.isPending || updateMutation.isPending}
          />
        )}

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-[#1A1625] border border-purple-500/20 rounded-2xl p-6">
                <Skeleton className="h-40 w-full mb-4 bg-purple-500/10" />
                <Skeleton className="h-6 w-3/4 mb-2 bg-purple-500/10" />
                <Skeleton className="h-4 w-full mb-2 bg-purple-500/10" />
                <Skeleton className="h-4 w-5/6 bg-purple-500/10" />
              </div>
            ))}
          </div>
        ) : filteredEntries.length === 0 ? (
          <div className="text-center py-20">
            <BookOpen className="w-16 h-16 mx-auto mb-4 text-amber-400 opacity-50" />
            <h3 className="text-2xl font-semibold text-gray-300 mb-2">
              {searchQuery ? "No Results Found" : "No Lore Entries Yet"}
            </h3>
            <p className="text-gray-500">
              {searchQuery ? "Try adjusting your search" : "The chronicles are being written..."}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredEntries.map((entry) => (
              <LoreCard 
                key={entry.id} 
                entry={entry}
                categoryIcons={categoryIcons}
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