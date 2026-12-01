import Std

theorem localPositiveRestraint {Color : Type} (adjacent : Color → Prop)
    (own : Color) (another : ∃ i, i ≠ own) :
    (∀ i, i ≠ own → ∃ c, adjacent c ∧ c ≠ i) ↔
      adjacent own ∨ ∃ c d, c ≠ d ∧ adjacent c ∧ adjacent d := by
  classical
  constructor
  · intro h
    by_cases ownPresent : adjacent own
    · exact Or.inl ownPresent
    · obtain ⟨i, hi⟩ := another
      obtain ⟨c, hc, _⟩ := h i hi
      have cNotOwn : c ≠ own := fun e => ownPresent (e ▸ hc)
      obtain ⟨d, hd, hdifferent⟩ := h c cNotOwn
      exact Or.inr ⟨c, d, Ne.symm hdifferent, hc, hd⟩
  · intro h i hi
    rcases h with ownPresent | ⟨c,d,hcd,hc,hd⟩
    · exact ⟨own, ownPresent, Ne.symm hi⟩
    · by_cases e : c = i
      · exact ⟨d, hd, fun di => hcd (e.trans di.symm)⟩
      · exact ⟨c, hc, e⟩

#print axioms localPositiveRestraint
