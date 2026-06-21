class MentorMenteeAllocator:
    """
    Intelligent Mentor-Mentee Allocation System using the Stable Matching Algorithm (Gale-Shapley).
    """

    def __init__(self, mentors_prefs, mentees_prefs):
        """
        Initializes the allocator with preferences.
        
        :param mentors_prefs: Dictionary mapping mentor names to a list of mentee names ordered by preference.
        :param mentees_prefs: Dictionary mapping mentee names to a list of mentor names ordered by preference.
        """
        self.mentors_prefs = mentors_prefs
        self.mentees_prefs = mentees_prefs
        self.mentors = list(mentors_prefs.keys())
        self.mentees = list(mentees_prefs.keys())
        
        # Validation
        if len(self.mentors) != len(self.mentees):
            raise ValueError("The number of mentors and mentees must be equal for a perfect matching.")

    def allocate(self):
        """
        Executes the Gale-Shapley algorithm to find a stable matching.
        This implementation is Mentee-optimal (Mentees propose to Mentors).
        
        :return: A dictionary mapping Mentors to their allocated Mentees.
        """
        # Keeps track of free mentees
        free_mentees = list(self.mentees)
        
        # Dictionary to store the current engagements: {mentor: mentee}
        engagements = {}
        
        # Dictionary to keep track of who each mentee has proposed to next.
        # mentee_proposals[mentee] = index of the next mentor to propose to in their preference list
        mentee_proposals = {mentee: 0 for mentee in self.mentees}
        
        # Helper dictionary for mentors to quickly rank mentees
        # mentor_rankings[mentor][mentee] = rank (lower is better)
        mentor_rankings = {}
        for mentor, prefs in self.mentors_prefs.items():
            mentor_rankings[mentor] = {mentee: rank for rank, mentee in enumerate(prefs)}

        print("Starting the Allocation Process...\n")

        while free_mentees:
            mentee = free_mentees[0]
            
            # Get the next mentor the mentee wants to propose to
            mentor_index = mentee_proposals[mentee]
            preferred_mentor = self.mentees_prefs[mentee][mentor_index]
            
            print(f"[{mentee}] is proposing to [{preferred_mentor}].")
            
            # The mentee has now proposed to this mentor, increment for next time if needed
            mentee_proposals[mentee] += 1

            # If the mentor is free, they accept the proposal
            if preferred_mentor not in engagements:
                print(f"  -> [{preferred_mentor}] is currently free and accepts the proposal from [{mentee}].")
                engagements[preferred_mentor] = mentee
                free_mentees.pop(0) # Mentee is no longer free
            else:
                # The mentor is currently engaged to someone else
                current_fiance = engagements[preferred_mentor]
                
                # The mentor compares their current engagement with the new proposal
                current_fiance_rank = mentor_rankings[preferred_mentor][current_fiance]
                new_proposal_rank = mentor_rankings[preferred_mentor][mentee]

                if new_proposal_rank < current_fiance_rank:
                    # Mentor prefers the new mentee
                    print(f"  -> [{preferred_mentor}] prefers [{mentee}] over their current mentee [{current_fiance}].")
                    print(f"  -> [{preferred_mentor}] breaks engagement with [{current_fiance}] and accepts [{mentee}].")
                    engagements[preferred_mentor] = mentee
                    free_mentees.pop(0) # New mentee is engaged
                    free_mentees.append(current_fiance) # Old mentee is free again
                else:
                    # Mentor prefers their current mentee
                    print(f"  -> [{preferred_mentor}] rejects [{mentee}] and stays with [{current_fiance}].")

        print("\nAllocation Complete!\n")
        return engagements


if __name__ == "__main__":
    # Example Dataset
    # Mentors and their ranked preferences for Mentees
    mentors_preferences = {
        "Prof. Smith": ["Alice", "Bob", "Charlie", "Diana"],
        "Prof. Johnson": ["Bob", "Alice", "Diana", "Charlie"],
        "Prof. Williams": ["Alice", "Diana", "Bob", "Charlie"],
        "Prof. Brown": ["Charlie", "Alice", "Diana", "Bob"]
    }

    # Mentees and their ranked preferences for Mentors
    mentees_preferences = {
        "Alice": ["Prof. Johnson", "Prof. Smith", "Prof. Brown", "Prof. Williams"],
        "Bob": ["Prof. Smith", "Prof. Johnson", "Prof. Williams", "Prof. Brown"],
        "Charlie": ["Prof. Williams", "Prof. Brown", "Prof. Smith", "Prof. Johnson"],
        "Diana": ["Prof. Brown", "Prof. Williams", "Prof. Johnson", "Prof. Smith"]
    }

    print("--- Intelligent Mentor-Mentee Allocation System ---")
    print("Using Stable Matching (Gale-Shapley Algorithm)\n")

    allocator = MentorMenteeAllocator(mentors_preferences, mentees_preferences)
    final_allocation = allocator.allocate()

    print("--- Final Stable Allocation ---")
    for mentor, mentee in final_allocation.items():
        print(f"Mentor: {mentor} <====> Mentee: {mentee}")
