import { useQuery } from '@tanstack/react-query';
import { useActor } from '../useActor';
import type { MiningRig } from '../../backend';

export function useListRigs() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<MiningRig[]>({
    queryKey: ['rigs'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.listRigs();
    },
    enabled: !!actor && !actorFetching,
  });
}
