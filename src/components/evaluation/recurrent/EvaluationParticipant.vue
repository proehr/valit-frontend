<template>
  <template v-if="!initialLoading">
    <template v-if="participants.length">
      <div
        class="row q-mb-xl q-col-gutter-lg"
        :class="{ 'flex-center q-mb-lg': $q.screen.lt.sm }"
      >
        <q-select
          outlined
          dense
          bg-color="white"
          class="col-xs-12 col-sm-4 col-md-3"
          v-model="participant"
          :label="$t('participantSelect')"
          :options="participants"
        >
          <template v-slot:selected>
            {{ $t("participantSelect") }}
            {{ participants.indexOf(participant) + 1 }}
          </template>
          <template v-slot:option="scope">
            <q-item v-bind="scope.itemProps">
              <q-item-section>
                <q-item-label>
                  {{ $t("participantSelect") }}
                  {{ participants.indexOf(scope.opt) + 1 }}</q-item-label
                >
              </q-item-section>
            </q-item>
          </template>
        </q-select>
        <q-pagination
          v-model="currentParticipant"
          :max="participants.length"
          input
        />
      </div>

      <div v-if="answersLoading" class="flex flex-center q-pt-xl">
        <q-spinner-pie color="secondary" size="6em" />
      </div>
      <div v-else class="q-mt-md q-gutter-y-lg relative-position">
        <div v-for="question in questions">
          <div v-if="question.questionType === 'TEXT'">
            <FreetextSingle
              :question="question"
              :position="questions.indexOf(question) + 1"
            />
          </div>
          <template v-if="question.questionType === 'CHOICE'">
            <q-card v-if="question.visualizationType === 'SCALE'">
              <RadioButtonsRow
                :question="question"
                :position="questions.indexOf(question) + 1"
              />
            </q-card>
            <q-card v-else-if="question.visualizationType === 'PIE'">
              <Thumbs :question="question" />
            </q-card>
          </template>
        </div>
      </div>
    </template>
    <div v-else class="q-py-lg flex items-center column">
      <q-avatar
        icon="edit_document"
        text-color="grey-5"
        class="bg-grey-2"
        size="90px"
      />
      <div class="text-h6 text-bold q-mt-md q-mb-sm">
        No students participated in this evaluation.
      </div>
    </div>
  </template>
  <div v-else class="flex flex-center full-height q-pt-xl">
    <q-spinner-pie color="secondary" size="6em" />
  </div>
</template>

<script lang="ts">
import axios from "axios";
import { ref } from "vue";
import RadioButtonsRow from "../../utils/RadioButtonsRow.vue";
import FreetextSingle from "../../utils/FreetextSingle.vue";
import Thumbs from "../../utils/Thumbs.vue";
import { useUserStore } from "src/stores/user";
import { Question } from "src/models/question";

export default {
  name: "EvalutionParticipant",
  components: { RadioButtonsRow, FreetextSingle, Thumbs },
  data() {
    return {
      participants: [] as number[],
      currentParticipant: ref(1),
      questions: [] as Question[],
      initialLoading: true,
      answersLoading: true,
    };
  },
  watch: {
    participant(newParticipant, oldParticipant) {
      if (newParticipant != oldParticipant) {
        this.currentParticipant =
          this.participants.findIndex((x) => x === newParticipant) + 1;
        this.getParticipantAnswers(newParticipant);
      }
    },
  },
  computed: {
    participant: {
      get() {
        return this.participants[this.currentParticipant - 1];
      },
      set(newValue: any) {
        if (newValue) {
          this.currentParticipant =
            this.participants.findIndex((x) => x === newValue) + 1;
        }
      },
    },
  },
  methods: {
    getParticipants() {
      const store = useUserStore();

      const config = {
        headers: {
          Authorization: `Bearer ${store.user?.token}`,
        },
      };

      axios
        .get(
          `http://localhost:8080/api/evaluations/${this.$route.params.evaluation_id}/participants`,
          config
        )
        .then((response) => {
          this.participants = response.data.sort();
        })
        .catch((error) => {
          this.$q.notify({
            message: error.message,
            color: "red-7",
          });
        })
        .finally(() => {
          this.initialLoading = false;
        });
    },
    getParticipantAnswers(participantId: number) {
      this.answersLoading = true;
      const store = useUserStore();

      const config = {
        headers: {
          Authorization: `Bearer ${store.user?.token}`,
        },
      };

      axios
        .get(
          `http://localhost:8080/api/evaluations/${this.$route.params.evaluation_id}/participant/${participantId}`,
          config
        )
        .then((response) => {
          this.questions = response.data.questions;
        })
        .catch((error) => {
          this.$q.notify({
            message: error.message,
            color: "red-7",
          });
        })
        .finally(() => {
          this.answersLoading = false;
        });
    },
  },
  mounted() {
    this.getParticipants();
  },
};
</script>

<style lang="scss" scoped></style>
