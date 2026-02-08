import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from '../useActor';
import type { MiningRig } from '../../backend';

export function useAddRig() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (rig: MiningRig) => {
      if (!actor) throw new Error('Actor not available');
      return actor.addRig(rig);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['rigs'] });
    },
  });
}

export function useUpdateRig() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ rigName, updatedRig }: { rigName: string; updatedRig: MiningRig }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.updateRig(rigName, updatedRig);
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['rigs'] });
      queryClient.invalidateQueries({ queryKey: ['rig', variables.rigName] });
    },
  });
}

export function useDeleteRig() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (rigName: string) => {
      if (!actor) throw new Error('Actor not available');
      return actor.deleteRig(rigName);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['rigs'] });
    },
  });
}
