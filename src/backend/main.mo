import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Float "mo:core/Float";
import Text "mo:core/Text";
import Runtime "mo:core/Runtime";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  public type MiningRig = {
    name : Text;
    algorithm : Text;
    hashrate : Float;
    hashrateUnit : Text;
    powerUsage : Float;
    electricityCostPerKwh : Float;
    poolFeePercent : Float;
    uptimePercent : Float;
    notes : ?Text;
  };

  public type UserProfile = {
    name : Text;
  };

  type MiningRigs = Map.Map<Text, MiningRig>;
  let rigsByUser = Map.empty<Principal, MiningRigs>();
  let userProfiles = Map.empty<Principal, UserProfile>();

  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // User Profile Management
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Mining Rig Management
  public shared ({ caller }) func addRig(rig : MiningRig) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can add rigs");
    };
    let currentRigs = switch (rigsByUser.get(caller)) {
      case (null) { Map.empty<Text, MiningRig>() };
      case (?rigs) { rigs };
    };
    currentRigs.add(rig.name, rig);
    rigsByUser.add(caller, currentRigs);
  };

  public shared ({ caller }) func updateRig(rigName : Text, updatedRig : MiningRig) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can update rigs");
    };
    switch (rigsByUser.get(caller)) {
      case (null) {
        Runtime.trap("No rigs found for user");
      };
      case (?userRigs) {
        userRigs.add(rigName, updatedRig);
      };
    };
  };

  public shared ({ caller }) func deleteRig(rigName : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can delete rigs");
    };
    switch (rigsByUser.get(caller)) {
      case (null) {
        Runtime.trap("No rigs found for user");
      };
      case (?userRigs) {
        userRigs.remove(rigName);
      };
    };
  };

  public query ({ caller }) func getRig(rigName : Text) : async ?MiningRig {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view rigs");
    };
    switch (rigsByUser.get(caller)) {
      case (null) { null };
      case (?userRigs) {
        userRigs.get(rigName);
      };
    };
  };

  public query ({ caller }) func listRigs() : async [MiningRig] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can list rigs");
    };
    switch (rigsByUser.get(caller)) {
      case (null) { [] };
      case (?userRigs) { userRigs.values().toArray() };
    };
  };
};
