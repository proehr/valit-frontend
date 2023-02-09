<template>
  <template v-if="!initialLoading">
    <div
      class="row q-mb-xl q-col-gutter-lg"
      :class="{ 'flex-center q-mb-lg': $q.screen.lt.sm }"
    >
      <q-select
        outlined
        dense
        bg-color="white"
        class="col-xs-12 col-sm-4 col-md-3"
        option-label="name"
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
    <div class="text-h6">{{ sectionHeadline }}</div>
    <div v-if="answersLoading" class="flex flex-center q-pt-xl">
      <q-spinner-pie color="secondary" size="6em" />
    </div>
    <template v-else>
      <div class="q-pt-lg q-gutter-y-xl">
        <div v-for="question in questions">
          <div
            v-if="
              question.questionType === 'TEXT' &&
              question.sectionNumber + 1 == currentPage
            "
          >
            <FreetextSingle
              :question="question"
              :position="questions.indexOf(question) + 1"
            />
          </div>
          <template v-if="question.questionType === 'CHOICE'">
            <q-card
              v-if="
                question.visualizationType === 'SCALE' &&
                question.sectionNumber + 1 == currentPage
              "
            >
              <RadioButtonsRow
                :question="question"
                :position="questions.indexOf(question) + 1"
              />
            </q-card>
            <q-card
              v-if="
                (question.visualizationType === 'PIE' ||
                  question.visualizationType === 'BAR') &&
                question.sectionNumber + 1 == currentPage
              "
            >
              <q-card-section class="q-pt-lg q-px-lg">
                <div class="text-subtitle1">
                  {{ questions.indexOf(question) + 1 }}.
                  {{ $t(question.questionKey) }}
                </div>
              </q-card-section>
              <q-card-section class="q-pt-xs q-px-lg">
                <div
                  v-for="(label, index) in choicesLabels(question.choices ?? {} as Choice[])"
                >
                  <div>
                    <q-radio
                      dense
                      class="cursor-inherit radio-button q-mb-md"
                      v-model="question.answers[0].value"
                      :val="index"
                      :label="$t(label)"
                      :color="
                        question.visualizationType === 'PIE'
                          ? radioButtonColor(label)
                          : 'primary'
                      "
                    />
                  </div>
                </div>
              </q-card-section>
            </q-card>
          </template>
        </div>
      </div>
      <div class="flex flex-center q-mt-xl">
        <q-pagination v-model="currentPage" :max="4" />
      </div>
    </template>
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
import { useUserStore } from "src/stores/user";
import { Question } from "src/models/question";
import { Choice } from "src/models/question";

export default {
  name: "SemesterEvalutionSummary",
  components: { RadioButtonsRow, FreetextSingle },
  data() {
    return {
      participants: [] as number[],
      currentParticipant: ref(1),
      questions: [] as Question[],
      currentPage: 1,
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
    currentPage(newPage, oldPage) {
      if (newPage != oldPage) window.scrollTo(0, 0);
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
    sectionHeadline() {
      return this.currentPage == 1
        ? this.$t("evaluation.headlines.generalCourseQuestions")
        : this.currentPage == 2
        ? this.$t("evaluation.headlines.courseTopics")
        : this.currentPage == 3
        ? this.$t("evaluation.headlines.teacherFeedback")
        : this.$t("evaluation.headlines.studentProfile");
    },
  },
  methods: {
    choicesLabels(choices: Choice[]): string[] {
      return choices
        .sort((a: Choice, b: Choice) => {
          return a.choiceValue - b.choiceValue;
        })
        .map((a: Choice) => a.choiceKey);
    },
    radioButtonColor(label: string) {
      return label === "choice.male"
        ? "primary"
        : label === "choice.female"
        ? "purple"
        : label === "choice.diverse"
        ? "secondary"
        : label === "choice.notSpecified"
        ? "accent"
        : "primary";
    },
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

<style lang="scss" scoped>
.radio-button {
  pointer-events: none;
}
</style>
