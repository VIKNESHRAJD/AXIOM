#include <iostream>
#include <vector>
#include <algorithm>
#include <functional>
#include <numeric>
#include <string>
#include <set>
#include <map>
#include <queue>
#include <stack>
#include <array>
#include <cassert>
#include <utility>
using namespace std;

int main(){
    vector<pair<int,int>> meetings{
        {1,4},{3,5},{4,6},{5,9},{7,10}};
    sort(meetings.begin(),meetings.end(),
        [](auto a,auto b){return a.second<b.second;});
    int last=-1,count=0;
    for(auto [s,e]:meetings)
        if(s>=last){++count; last=e;}
    cout << count;
}
