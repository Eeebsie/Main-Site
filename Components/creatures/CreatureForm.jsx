import React, { useState } from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { X, Save, Plus, Trash2 } from "lucide-react";

const creatureTypes = ["Beast", "Undead", "Demon", "Dragon", "Elemental", "Construct", "Aberration", "Humanoid"];

export default function CreatureForm({ creature, onSubmit, onCancel, isSubmitting }) {
  const [formData, setFormData] = useState(creature || {
    name: "",
    type: "Beast",
    challenge_rating: 1,
    description: "",
    abilities: [],
    habitat: "",
    loot: [],
    image_url: "",
  });

  const [abilityInput, setAbilityInput] = useState({ name: "", description: "" });
  const [lootInput, setLootInput] = useState("");

  const addAbility = () => {
    if (abilityInput.name.trim() && abilityInput.description.trim()) {
      setFormData(prev => ({
        ...prev,
        abilities: [...(prev.abilities || []), { ...abilityInput }]
      }));
      setAbilityInput({ name: "", description: "" });
    }
  };

  const removeAbility = (index) => {
    setFormData(prev => ({
      ...prev,
      abilities: prev.abilities.filter((_, i) => i !== index)
    }));
  };

  const addLoot = () => {
    if (lootInput.trim()) {
      setFormData(prev => ({
        ...prev,
        loot: [...(prev.loot || []), lootInput.trim()]
      }));
      setLootInput("");
    }
  };

  const removeLoot = (index) => {
    setFormData(prev => ({
      ...prev,
      loot: prev.loot.filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <Card className="bg-[#1A1625] border-red-500/30 p-6 mb-8">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-2xl font-bold text-red-300">
          {creature ? 'Edit Creature' : 'Add New Creature'}
        </h3>
        <Button variant="ghost" size="icon" onClick={onCancel}>
          <X className="w-5 h-5" />
        </Button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="name">Creature Name</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
              placeholder="e.g., Shadow Wyrm"
              className="bg-[#0A0612] border-red-500/30 text-gray-200"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="type">Type</Label>
            <Select
              value={formData.type}
              onValueChange={(value) => setFormData(prev => ({ ...prev, type: value }))}
            >
              <SelectTrigger className="bg-[#0A0612] border-red-500/30 text-gray-200">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {creatureTypes.map((type) => (
                  <SelectItem key={type} value={type}>{type}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="challenge_rating">Challenge Rating (1-20)</Label>
            <Input
              id="challenge_rating"
              type="number"
              min="1"
              max="20"
              value={formData.challenge_rating}
              onChange={(e) => setFormData(prev => ({ ...prev, challenge_rating: parseInt(e.target.value) }))}
              className="bg-[#0A0612] border-red-500/30 text-gray-200"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="image_url">Image URL (optional)</Label>
            <Input
              id="image_url"
              value={formData.image_url}
              onChange={(e) => setFormData(prev => ({ ...prev, image_url: e.target.value }))}
              placeholder="https://..."
              className="bg-[#0A0612] border-red-500/30 text-gray-200"
            />
          </div>
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="description">Description</Label>
          <Textarea
            id="description"
            value={formData.description}
            onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
            placeholder="Describe the creature..."
            className="bg-[#0A0612] border-red-500/30 text-gray-200 min-h-24"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="habitat">Habitat</Label>
          <Input
            id="habitat"
            value={formData.habitat}
            onChange={(e) => setFormData(prev => ({ ...prev, habitat: e.target.value }))}
            placeholder="Where is this creature found?"
            className="bg-[#0A0612] border-red-500/30 text-gray-200"
          />
        </div>

        <div className="space-y-3">
          <Label>Abilities</Label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <Input
              value={abilityInput.name}
              onChange={(e) => setAbilityInput(prev => ({ ...prev, name: e.target.value }))}
              placeholder="Ability name"
              className="bg-[#0A0612] border-red-500/30 text-gray-200"
            />
            <div className="flex gap-2">
              <Input
                value={abilityInput.description}
                onChange={(e) => setAbilityInput(prev => ({ ...prev, description: e.target.value }))}
                placeholder="Description"
                className="bg-[#0A0612] border-red-500/30 text-gray-200"
              />
              <Button type="button" onClick={addAbility} variant="outline">
                <Plus className="w-4 h-4" />
              </Button>
            </div>
          </div>
          <div className="space-y-2">
            {formData.abilities?.map((ability, index) => (
              <div key={index} className="bg-red-500/10 border border-red-500/30 rounded-lg p-3 flex justify-between items-start">
                <div>
                  <p className="font-medium text-red-300">{ability.name}</p>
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

        <div className="space-y-3">
          <Label>Loot</Label>
          <div className="flex gap-2">
            <Input
              value={lootInput}
              onChange={(e) => setLootInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addLoot())}
              placeholder="Add loot item..."
              className="bg-[#0A0612] border-red-500/30 text-gray-200"
            />
            <Button type="button" onClick={addLoot} variant="outline">
              <Plus className="w-4 h-4" />
            </Button>
          </div>
          <div className="flex flex-wrap gap-2">
            {formData.loot?.map((item, index) => (
              <div key={index} className="bg-amber-500/10 border border-amber-500/30 rounded-lg px-3 py-1 flex items-center gap-2">
                <span className="text-sm text-amber-300">{item}</span>
                <button
                  type="button"
                  onClick={() => removeLoot(index)}
                  className="text-gray-400 hover:text-red-400"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-end gap-3 pt-4">
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
          <Button
            type="submit"
            disabled={isSubmitting}
            className="bg-gradient-to-r from-red-600 to-red-500 hover:from-red-500 hover:to-red-600 text-white"
          >
            <Save className="w-4 h-4 mr-2" />
            {isSubmitting ? 'Saving...' : creature ? 'Update' : 'Create'}
          </Button>
        </div>
      </form>
    </Card>
  );
}