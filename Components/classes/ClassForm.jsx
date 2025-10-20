import React, { useState } from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { X, Save, Plus, Trash2 } from "lucide-react";

export default function ClassForm({ classData, onSubmit, onCancel, isSubmitting }) {
  const [formData, setFormData] = useState(classData || {
    name: "",
    title: "",
    description: "",
    primary_attribute: "Strength",
    role: "DPS",
    difficulty: "Intermediate",
    abilities: [],
    lore: "",
    image_url: "",
  });

  const [abilityInput, setAbilityInput] = useState({ name: "", description: "", type: "" });

  const addAbility = () => {
    if (abilityInput.name.trim() && abilityInput.description.trim()) {
      setFormData(prev => ({
        ...prev,
        abilities: [...(prev.abilities || []), { ...abilityInput }]
      }));
      setAbilityInput({ name: "", description: "", type: "" });
    }
  };

  const removeAbility = (index) => {
    setFormData(prev => ({
      ...prev,
      abilities: prev.abilities.filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <Card className="bg-[#1A1625] border-purple-500/30 p-6 mb-8">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-2xl font-bold text-purple-300">
          {classData ? 'Edit Class' : 'Create New Class'}
        </h3>
        <Button variant="ghost" size="icon" onClick={onCancel}>
          <X className="w-5 h-5" />
        </Button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="name">Class Name</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
              placeholder="e.g., Shadow Blade"
              className="bg-[#0A0612] border-purple-500/30 text-gray-200"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              value={formData.title}
              onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
              placeholder="e.g., Master of Darkness"
              className="bg-[#0A0612] border-purple-500/30 text-gray-200"
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="description">Description</Label>
          <Textarea
            id="description"
            value={formData.description}
            onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
            placeholder="Class description..."
            className="bg-[#0A0612] border-purple-500/30 text-gray-200 min-h-24"
            required
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <Label htmlFor="primary_attribute">Primary Attribute</Label>
            <Select
              value={formData.primary_attribute}
              onValueChange={(value) => setFormData(prev => ({ ...prev, primary_attribute: value }))}
            >
              <SelectTrigger className="bg-[#0A0612] border-purple-500/30 text-gray-200">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Strength">Strength</SelectItem>
                <SelectItem value="Dexterity">Dexterity</SelectItem>
                <SelectItem value="Intelligence">Intelligence</SelectItem>
                <SelectItem value="Wisdom">Wisdom</SelectItem>
                <SelectItem value="Vitality">Vitality</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="role">Role</Label>
            <Select
              value={formData.role}
              onValueChange={(value) => setFormData(prev => ({ ...prev, role: value }))}
            >
              <SelectTrigger className="bg-[#0A0612] border-purple-500/30 text-gray-200">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Tank">Tank</SelectItem>
                <SelectItem value="DPS">DPS</SelectItem>
                <SelectItem value="Support">Support</SelectItem>
                <SelectItem value="Hybrid">Hybrid</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="difficulty">Difficulty</Label>
            <Select
              value={formData.difficulty}
              onValueChange={(value) => setFormData(prev => ({ ...prev, difficulty: value }))}
            >
              <SelectTrigger className="bg-[#0A0612] border-purple-500/30 text-gray-200">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Beginner">Beginner</SelectItem>
                <SelectItem value="Intermediate">Intermediate</SelectItem>
                <SelectItem value="Advanced">Advanced</SelectItem>
                <SelectItem value="Master">Master</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="image_url">Image URL (optional)</Label>
          <Input
            id="image_url"
            value={formData.image_url}
            onChange={(e) => setFormData(prev => ({ ...prev, image_url: e.target.value }))}
            placeholder="https://..."
            className="bg-[#0A0612] border-purple-500/30 text-gray-200"
          />
        </div>

        <div className="space-y-3">
          <Label>Abilities</Label>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <Input
              value={abilityInput.name}
              onChange={(e) => setAbilityInput(prev => ({ ...prev, name: e.target.value }))}
              placeholder="Ability name"
              className="bg-[#0A0612] border-purple-500/30 text-gray-200"
            />
            <Input
              value={abilityInput.type}
              onChange={(e) => setAbilityInput(prev => ({ ...prev, type: e.target.value }))}
              placeholder="Type (optional)"
              className="bg-[#0A0612] border-purple-500/30 text-gray-200"
            />
            <div className="flex gap-2">
              <Input
                value={abilityInput.description}
                onChange={(e) => setAbilityInput(prev => ({ ...prev, description: e.target.value }))}
                placeholder="Description"
                className="bg-[#0A0612] border-purple-500/30 text-gray-200"
              />
              <Button type="button" onClick={addAbility} variant="outline">
                <Plus className="w-4 h-4" />
              </Button>
            </div>
          </div>
          <div className="space-y-2">
            {formData.abilities?.map((ability, index) => (
              <div key={index} className="bg-purple-500/10 border border-purple-500/30 rounded-lg p-3 flex justify-between items-start">
                <div>
                  <p className="font-medium text-purple-300">{ability.name} {ability.type && `(${ability.type})`}</p>
                  <p className="text-sm text-gray-400">{ability.description}</p>
                </div>
                <button
                  type="button"
                  onClick={() => removeAbility(index)}
                  className="text-gray-400 hover:text-red-400"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="lore">Lore</Label>
          <Textarea
            id="lore"
            value={formData.lore}
            onChange={(e) => setFormData(prev => ({ ...prev, lore: e.target.value }))}
            placeholder="Class lore and background..."
            className="bg-[#0A0612] border-purple-500/30 text-gray-200 min-h-24"
          />
        </div>

        <div className="flex justify-end gap-3 pt-4">
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
          <Button
            type="submit"
            disabled={isSubmitting}
            className="bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-500 hover:to-purple-600 text-white"
          >
            <Save className="w-4 h-4 mr-2" />
            {isSubmitting ? 'Saving...' : classData ? 'Update' : 'Create'}
          </Button>
        </div>
      </form>
    </Card>
  );
}